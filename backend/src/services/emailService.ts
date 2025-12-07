import { Resend } from 'resend';
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';
import { RfpStatus } from '../types/enums';
import { emailTemplates } from './emailTemplateEngine';
import { CONFIG, ENV } from '../config/constants';

const prisma = new PrismaClient();
const resend = new Resend(ENV.RESEND_API_KEY);

class EmailService {
  /**
   * Send RFP to selected vendors via email
   */
  async sendRFPToVendors(rfpId: string, vendorIds: string[]) {
    const rfp = await prisma.rfp.findUnique({
      where: { id: rfpId },
    });

    if (!rfp) {
      throw new Error('RFP not found');
    }

    const vendors = await prisma.vendor.findMany({
      where: { id: { in: vendorIds } },
    });

    const results = [];
    const fromEmail = ENV.RESEND_FROM_EMAIL;
    const replyToEmail = ENV.RESEND_REPLY_TO || fromEmail;
    
    // Use test mode configuration
    const testMode = ENV.RESEND_TEST_MODE;
    const testEmail = ENV.RESEND_TEST_EMAIL;

    for (const vendor of vendors) {
      try {
        const referenceId = `rfp-${rfpId}-${vendor.id}-${randomUUID()}`;
        const emailContent = this.generateRFPEmailFromTemplate(rfp, vendor, referenceId);
        
        // Use test email in test mode, otherwise use vendor email
        const recipientEmail = testMode ? testEmail : vendor.email;

        const { data, error } = await resend.emails.send({
          from: fromEmail,
          to: recipientEmail,
          subject: `RFP Request: ${rfp.title} [REF:${referenceId}] ${testMode ? `(TEST - Original: ${vendor.email})` : ''}`,
          html: emailContent,
          reply_to: replyToEmail,
          headers: {
            'X-Reference-ID': referenceId,
            'X-RFP-ID': rfpId,
            'X-Vendor-ID': vendor.id,
            'X-Original-Vendor-Email': vendor.email,
          },
        });

        if (error) {
          throw error;
        }

        results.push({
          vendorId: vendor.id,
          vendorEmail: vendor.email,
          status: 'sent',
          messageId: data?.id,
          referenceId,
        });

        // Update RFP status to AWAITING_RESPONSES when sent
        if (rfp.status === RfpStatus.DRAFT) {
          await prisma.rfp.update({
            where: { id: rfpId },
            data: { status: RfpStatus.AWAITING_RESPONSES },
          });
        }
      } catch (error: any) {
        console.error(`Failed to send email to ${vendor.email}:`, error);
        results.push({
          vendorId: vendor.id,
          vendorEmail: vendor.email,
          status: 'failed',
          error: error.message,
        });
      }
    }

    return {
      rfpId,
      totalVendors: vendors.length,
      results,
      sentCount: results.filter((r) => r.status === 'sent').length,
      failedCount: results.filter((r) => r.status === 'failed').length,
    };
  }

  /**
   * Generate HTML email for RFP using template engine
   */
  private generateRFPEmailFromTemplate(rfp: any, vendor: any, referenceId: string): string {
    // Format line items for template
    const lineItemsHtml = rfp.lineItems
      ? JSON.parse(JSON.stringify(rfp.lineItems))
          .map(
            (item: any) => `
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${item.name || 'Item'}</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${item.quantity || 'N/A'}</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${JSON.stringify(item.specs || {})}</td>
          </tr>
        `
          )
          .join('')
      : '<tr><td colspan="3" style="padding: 12px;">No line items specified</td></tr>';

    // Format project details
    const projectDetails = [
      rfp.budget ? `<li><strong>Budget:</strong> $${rfp.budget.toLocaleString()} ${rfp.currency || 'USD'}</li>` : '',
      rfp.deliveryDays ? `<li><strong>Required Delivery:</strong> ${rfp.deliveryDays} days</li>` : '',
      rfp.paymentTerms ? `<li><strong>Payment Terms:</strong> ${rfp.paymentTerms}</li>` : '',
      rfp.warrantyMonths ? `<li><strong>Warranty:</strong> ${rfp.warrantyMonths} months</li>` : '',
    ].filter(Boolean).join('\n        ');

    // Render template with data
    return emailTemplates.render(CONFIG.EMAIL.TEMPLATES.RFP_REQUEST, {
      rfpTitle: rfp.title,
      rfpDescription: rfp.descriptionRaw,
      vendorName: vendor.name,
      referenceId: referenceId,
      lineItems: lineItemsHtml,
      projectDetails: projectDetails,
    });
  }

  /**
   * Generate HTML email for RFP (deprecated - use generateRFPEmailFromTemplate)
   * @deprecated Use generateRFPEmailFromTemplate instead
   */
  private generateRFPEmail(rfp: any, vendor: any, referenceId: string): string {
    const lineItemsHtml = rfp.lineItems
      ? JSON.parse(JSON.stringify(rfp.lineItems))
          .map(
            (item: any) => `
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${item.name || 'Item'}</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${item.quantity || 'N/A'}</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${JSON.stringify(item.specs || {})}</td>
          </tr>
        `
          )
          .join('')
      : '<tr><td colspan="3" style="padding: 12px;">No line items specified</td></tr>';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RFP: ${rfp.title}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
  <div style="background-color: #ffffff; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <div style="background-color: #4f46e5; color: white; padding: 20px; border-radius: 8px 8px 0 0; margin: -30px -30px 20px -30px;">
      <h1 style="margin: 0; font-size: 24px;">Request for Proposal</h1>
      <p style="margin: 10px 0 0 0; opacity: 0.9;">Reference: ${referenceId}</p>
    </div>

    <p style="font-size: 16px; margin-bottom: 20px;">Dear ${vendor.name},</p>

    <p>We are inviting you to submit a proposal for the following project:</p>

    <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; margin: 20px 0;">
      <h2 style="margin: 0 0 15px 0; color: #1f2937; font-size: 20px;">${rfp.title}</h2>
      <p style="margin: 0; white-space: pre-wrap;">${rfp.descriptionRaw}</p>
    </div>

    <h3 style="color: #1f2937; margin-top: 30px;">Project Requirements:</h3>
    
    <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
      <thead>
        <tr style="background-color: #f3f4f6;">
          <th style="padding: 12px; border: 1px solid #e5e7eb; text-align: left;">Item</th>
          <th style="padding: 12px; border: 1px solid #e5e7eb; text-align: left;">Quantity</th>
          <th style="padding: 12px; border: 1px solid #e5e7eb; text-align: left;">Specifications</th>
        </tr>
      </thead>
      <tbody>
        ${lineItemsHtml}
      </tbody>
    </table>

    <div style="margin: 30px 0; padding: 15px; background-color: #eff6ff; border-left: 4px solid #3b82f6; border-radius: 4px;">
      <h3 style="margin: 0 0 10px 0; color: #1e40af; font-size: 16px;">Project Details:</h3>
      <ul style="margin: 0; padding-left: 20px;">
        ${rfp.budget ? `<li><strong>Budget:</strong> $${rfp.budget.toLocaleString()} ${rfp.currency || 'USD'}</li>` : ''}
        ${rfp.deliveryDays ? `<li><strong>Required Delivery:</strong> ${rfp.deliveryDays} days</li>` : ''}
        ${rfp.paymentTerms ? `<li><strong>Payment Terms:</strong> ${rfp.paymentTerms}</li>` : ''}
        ${rfp.warrantyMonths ? `<li><strong>Warranty:</strong> ${rfp.warrantyMonths} months</li>` : ''}
      </ul>
    </div>

    <h3 style="color: #1f2937; margin-top: 30px;">How to Respond:</h3>
    <p style="background-color: #fef3c7; padding: 15px; border-radius: 6px; border-left: 4px solid #f59e0b;">
      <strong>Simply reply to this email</strong> with your proposal including:
    </p>
    <ul style="margin: 10px 0;">
      <li>Detailed pricing breakdown for each item</li>
      <li>Delivery timeline</li>
      <li>Payment terms</li>
      <li>Warranty information</li>
      <li>Any additional services or value-adds</li>
    </ul>

    <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
      <strong>Important:</strong> Please keep the reference number [REF:${referenceId}] in the subject line when replying to ensure your proposal is properly tracked.
    </p>

    <div style="margin-top: 30px; text-align: center; color: #9ca3af; font-size: 12px;">
      <p>This is an automated email from AI-RFP Management System</p>
      <p>If you have any questions, please reply to this email</p>
    </div>
  </div>
</body>
</html>
    `;
  }

  /**
   * Check inbox for new vendor responses (placeholder for webhook implementation)
   */
  async checkInbox() {
    // With Resend, you would use webhooks instead of polling
    // This is a placeholder for the old IMAP implementation
    return {
      message: 'Please configure Resend webhooks for inbound emails',
      webhookUrl: `${process.env.BACKEND_URL}/api/email/webhook/resend`,
    };
  }
}

export const emailService = new EmailService();
