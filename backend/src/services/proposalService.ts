import { PrismaClient, Prisma } from '@prisma/client';
import { aiService } from './aiService';
import { RfpStatus, ProposalStatus } from '../types/enums';

const prisma = new PrismaClient();

// Helper function to convert string/range to number
function parseNumericValue(value: any): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    // Handle ranges like "2400000-3600000" - take the average
    if (value.includes('-')) {
      const parts = value.split('-').map(p => parseFloat(p.replace(/,/g, '')));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return (parts[0] + parts[1]) / 2;
      }
    }
    // Handle single numbers with commas
    const cleaned = value.replace(/,/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  }
  return null;
}

class ProposalService {
  /**
   * Create or update proposal from vendor response
   */
  async createProposal(data: any) {
    return await prisma.proposal.create({
      data,
      include: {
        rfp: true,
        vendor: true,
      },
    });
  }

  /**
   * Simulate vendor response (for demo purposes)
   */
  async simulateVendorResponse(rfpId: string, vendorId: string, responseText: string) {
    // Get RFP context
    const rfp = await prisma.rfp.findUnique({
      where: { id: rfpId },
    });

    if (!rfp) {
      throw new Error('RFP not found');
    }

    // Parse response with AI
    const parsed = await aiService.parseVendorResponse(responseText, rfp);

    // Convert parsed values to proper types
    const totalPrice = parseNumericValue(parsed.totalPrice);
    const deliveryDays = parseNumericValue(parsed.deliveryDays);
    const warrantyMonths = parseNumericValue(parsed.warrantyMonths);

    // Score the proposal
    const tempProposal = {
      totalPrice,
      deliveryDays,
      paymentTerms: parsed.paymentTerms,
      warrantyMonths,
      completenessScore: parsed.completenessScore,
    };
    
    const scoring = await aiService.scoreProposal(tempProposal, rfp);

    // Create or update proposal
    const proposal = await prisma.proposal.upsert({
      where: {
        rfpId_vendorId: {
          rfpId,
          vendorId,
        },
      },
      create: {
        rfpId,
        vendorId,
        rawEmailBody: responseText,
        parsedJson: parsed.parsedJson,
        lineItems: parsed.lineItems,
        totalPrice,
        currency: parsed.currency as any, // AI returns string, Prisma will validate
        deliveryDays,
        paymentTerms: parsed.paymentTerms,
        warrantyMonths,
        completenessScore: parsed.completenessScore,
        aiScore: scoring.score,
        aiReason: scoring.reason,
        status: ProposalStatus.PENDING,
        receivedAt: new Date(),
      },
      update: {
        rawEmailBody: responseText,
        parsedJson: parsed.parsedJson,
        lineItems: parsed.lineItems,
        totalPrice,
        currency: parsed.currency as any, // AI returns string, Prisma will validate
        deliveryDays,
        paymentTerms: parsed.paymentTerms,
        warrantyMonths,
        completenessScore: parsed.completenessScore,
        aiScore: scoring.score,
        aiReason: scoring.reason,
        receivedAt: new Date(),
      },
      include: {
        rfp: true,
        vendor: true,
      },
    });

    // Invalidate cached comparison when proposal is created/updated
    await this.invalidateComparisonCache(rfpId);

    // Update RFP status to UNDER_REVIEW when first proposal is received
    if (rfp.status === RfpStatus.AWAITING_RESPONSES) {
      await prisma.rfp.update({
        where: { id: rfpId },
        data: { status: RfpStatus.UNDER_REVIEW },
      });
    }

    return proposal;
  }

  /**
   * Get proposals for an RFP
   */
  async getProposalsByRFP(rfpId: string) {
    return await prisma.proposal.findMany({
      where: { rfpId },
      include: {
        vendor: true,
        rfp: true,
      },
    });
  }

  /**
   * Get proposal by ID
   */
  async getProposalById(id: string) {
    return await prisma.proposal.findUnique({
      where: { id },
      include: {
        rfp: true,
        vendor: true,
      },
    });
  }

  /**
   * Update proposal
   */
  async updateProposal(id: string, data: any) {
    const proposal = await prisma.proposal.update({
      where: { id },
      data,
      include: {
        rfp: true,
        vendor: true,
      },
    });

    // Invalidate cached comparison when proposal is updated
    await this.invalidateComparisonCache(proposal.rfpId);

    return proposal;
  }

  /**
   * Invalidate comparison cache for an RFP
   */
  async invalidateComparisonCache(rfpId: string) {
    await prisma.rfp.update({
      where: { id: rfpId },
      data: {
        comparisonAnalysis: null,
        comparisonData: Prisma.JsonNull,
        recommendedVendorId: null,
        comparisonGeneratedAt: null,
      } as any,
    });
  }

  /**
   * Get comparison for RFP
   */
  async getComparison(rfpId: string): Promise<any> {
    const rfp: any = await prisma.rfp.findUnique({
      where: { id: rfpId },
      include: {
        proposals: {
          include: {
            vendor: true,
          },
        },
      },
    });

    if (!rfp) {
      throw new Error('RFP not found');
    }

    if (rfp.proposals.length === 0) {
      return {
        proposals: [],
        analysis: 'No proposals have been submitted yet.',
        recommendation: null,
      };
    }

    // Check if we have a cached comparison that's still valid
    // Cache is valid if it exists and no proposals have been updated since cache was generated
    const latestProposalUpdate = rfp.proposals.reduce((latest: Date, proposal: any) => {
      return proposal.updatedAt > latest ? proposal.updatedAt : latest;
    }, new Date(0));

    const hasCachedComparison = rfp.comparisonAnalysis && 
                                rfp.comparisonData && 
                                rfp.comparisonGeneratedAt &&
                                rfp.comparisonGeneratedAt > latestProposalUpdate;

    if (hasCachedComparison) {
      // Return cached comparison
      const proposalsWithContent = rfp.proposals.map((proposal: any) => ({
        ...proposal,
        content: proposal.rawEmailBody,
      }));

      return {
        proposals: proposalsWithContent,
        analysis: rfp.comparisonAnalysis,
        recommendation: rfp.recommendedVendorId ? {
          vendorId: rfp.recommendedVendorId,
          reasoning: (rfp.comparisonData as any)?.recommendationReasoning || 'No specific reasoning provided.',
        } : null,
      };
    }

    // Generate AI comparison (cache miss or stale cache)
    const comparison = await aiService.compareProposals(rfp, rfp.proposals);

    // Transform to match frontend expectations
    const topRecommendation = comparison.recommendations && comparison.recommendations.length > 0
      ? comparison.recommendations[0]
      : null;

    // Cache the comparison results in the database
    await prisma.rfp.update({
      where: { id: rfpId },
      data: {
        comparisonAnalysis: comparison.summary || 'Comparison analysis unavailable.',
        comparisonData: {
          ...comparison,
          recommendationReasoning: topRecommendation?.reasoning || topRecommendation?.reason,
        },
        recommendedVendorId: topRecommendation?.vendorId || topRecommendation?.vendor || null,
        comparisonGeneratedAt: new Date(),
      } as any,
    });

    // Map rawEmailBody to content for frontend
    const proposalsWithContent = rfp.proposals.map((proposal: any) => ({
      ...proposal,
      content: proposal.rawEmailBody,
    }));

    return {
      proposals: proposalsWithContent,
      analysis: comparison.summary || 'Comparison analysis unavailable.',
      recommendation: topRecommendation ? {
        vendorId: topRecommendation.vendorId || topRecommendation.vendor,
        reasoning: topRecommendation.reasoning || topRecommendation.reason || 'No specific reasoning provided.',
      } : null,
    };
  }
}

export const proposalService = new ProposalService();
