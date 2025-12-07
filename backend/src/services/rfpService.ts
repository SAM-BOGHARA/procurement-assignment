import { PrismaClient } from '@prisma/client';
import { aiService } from './aiService';

// Import enums from our types file (matches Prisma schema)
import { RfpStatus } from '../types/enums';

const prisma = new PrismaClient();

class RFPService {
  /**
   * Create RFP from natural language description
   */
  async createRFP(descriptionRaw: string) {
    // Parse with AI
    const parsed = await aiService.parseRFP(descriptionRaw);

    // Create in database
    const rfp = await prisma.rfp.create({
      data: {
        descriptionRaw,
        title: parsed.title,
        structuredJson: parsed.structuredJson,
        lineItems: parsed.lineItems,
        budget: parsed.budget,
        deliveryDays: parsed.deliveryDays,
        paymentTerms: parsed.paymentTerms,
        warrantyMonths: parsed.warrantyMonths,
        status: RfpStatus.DRAFT,
      },
    });

    return rfp;
  }

  /**
   * Get all RFPs with optional filters
   */
  async getAllRFPs(status?: string) {
    return await prisma.rfp.findMany({
      where: status ? { status: status as any } : undefined,
      include: {
        proposals: {
          include: {
            vendor: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Get RFP by ID with proposals
   */
  async getRFPById(id: string) {
    return await prisma.rfp.findUnique({
      where: { id },
      include: {
        proposals: {
          include: {
            vendor: true,
          },
        },
      },
    });
  }

  /**
   * Update RFP
   */
  async updateRFP(id: string, data: any) {
    return await prisma.rfp.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete RFP
   */
  async deleteRFP(id: string) {
    return await prisma.rfp.delete({
      where: { id },
    });
  }
}

export const rfpService = new RFPService();
