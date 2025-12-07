import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash-lite',
  generationConfig: {
    temperature: 0.3,
  },
});

interface ParsedRFP {
  title: string;
  structuredJson: any;
  lineItems: any[];
  budget?: number;
  deliveryDays?: number;
  paymentTerms?: string;
  warrantyMonths?: number;
}

interface ParsedProposal {
  parsedJson: any;
  lineItems: any[];
  totalPrice?: number;
  currency?: string;
  deliveryDays?: number;
  paymentTerms?: string;
  warrantyMonths?: number;
  completenessScore?: number;
}

interface ComparisonResult {
  summary: string;
  recommendations: any[];
  scoredProposals: any[];
}

class AIService {
  /**
   * Parse natural language RFP description into structured data
   */
  async parseRFP(descriptionRaw: string): Promise<ParsedRFP> {
    const prompt = `You are an expert procurement assistant. Extract structured RFP information from natural language.
          
Extract:
- title: A clear, concise title
- lineItems: Array of items with name, quantity, and specs
- budget: Total budget (number only)
- deliveryDays: Delivery timeline in days
- paymentTerms: Payment terms (e.g., "Net 30")
- warrantyMonths: Warranty period in months

IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks, no explanations.

RFP Description:
${descriptionRaw}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(text);

    return {
      title: parsed.title || 'Untitled RFP',
      structuredJson: parsed,
      lineItems: parsed.lineItems || [],
      budget: parsed.budget,
      deliveryDays: parsed.deliveryDays,
      paymentTerms: parsed.paymentTerms,
      warrantyMonths: parsed.warrantyMonths,
    };
  }

  /**
   * Parse vendor response email into structured proposal data
   */
  async parseVendorResponse(
    responseText: string,
    rfpContext: any
  ): Promise<ParsedProposal> {
    const prompt = `You are an expert at parsing vendor proposals. Extract structured data from vendor responses.

The RFP requested: ${JSON.stringify(rfpContext.lineItems || [])}

Extract from vendor response:
- lineItems: Array matching RFP items with unitPrice, quantity, subtotal
- totalPrice: Total cost (number)
- currency: Currency code (default USD)
- deliveryDays: Delivery timeline in days
- paymentTerms: Payment terms
- warrantyMonths: Warranty period in months
- completenessScore: 0-100 score on how complete the response is

IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks.

Vendor Response:
${responseText}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(text);

    return {
      parsedJson: parsed,
      lineItems: parsed.lineItems || [],
      totalPrice: parsed.totalPrice,
      currency: parsed.currency || 'USD',
      deliveryDays: parsed.deliveryDays,
      paymentTerms: parsed.paymentTerms,
      warrantyMonths: parsed.warrantyMonths,
      completenessScore: parsed.completenessScore || 0,
    };
  }

  /**
   * Compare multiple proposals and provide AI recommendations
   */
  async compareProposals(
    rfp: any,
    proposals: any[]
  ): Promise<ComparisonResult> {
    const proposalSummaries = proposals.map((p) => ({
      vendorId: p.vendorId,
      vendor: p.vendor.name,
      totalPrice: p.totalPrice,
      deliveryDays: p.deliveryDays,
      paymentTerms: p.paymentTerms,
      warrantyMonths: p.warrantyMonths,
      completenessScore: p.completenessScore,
      lineItems: p.lineItems,
    }));

    const prompt = `You are a procurement analyst. Compare vendor proposals and provide recommendations.

**CRITICAL RANKING CRITERIA (in order of importance):**
1. **AI Score** (highest priority) - The AI score reflects overall proposal quality
2. Price competitiveness - Balance between cost and value
3. Delivery timelines - Must meet project deadlines
4. Payment terms - Favorable payment conditions
5. Warranty coverage - Long-term support and guarantees
6. Completeness of response - Thoroughness of proposal

**RECOMMENDATION LOGIC:**
- The vendor with the HIGHEST AI score should be the TOP recommendation
- Only recommend a lower-scored vendor if there are CRITICAL issues with the highest scorer
- Price alone should NOT override a significantly higher AI score
- A vendor with score 95 should typically be preferred over score 78, even if price is higher

Provide:
1. A summary of key differences
2. Scored ranking (0-100) for each proposal with reasons
3. Top recommendation with detailed reasoning (must explain if not choosing highest score)

Return valid JSON with: summary, recommendations (array), scoredProposals (array with vendor, score, reasons, strengths, weaknesses)

CRITICAL: In the recommendations array, use "vendorId" field with the EXACT vendorId value provided in the proposal data, NOT the vendor name.

IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks.

RFP: ${rfp.title}
Budget: ${rfp.budget}

Proposals:
${JSON.stringify(proposalSummaries, null, 2)}

Please analyze and compare these proposals. Remember: HIGHEST AI SCORE should be the top recommendation unless there are critical blocking issues. Use vendorId in recommendations, not vendor names.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(text);

    return {
      summary: parsed.summary || 'Analysis completed',
      recommendations: parsed.recommendations || [],
      scoredProposals: parsed.scoredProposals || [],
    };
  }

  /**
   * Score a single proposal
   */
  async scoreProposal(proposal: any, rfp: any): Promise<{ score: number; reason: string }> {
    const prompt = `Score this vendor proposal from 0-100 based on:
- Price (compared to budget)
- Delivery timeline
- Payment terms
- Warranty
- Completeness

Return JSON: { score: number, reason: string }

IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks.

RFP Budget: ${rfp.budget}, Required Delivery: ${rfp.deliveryDays} days

Proposal: 
- Price: ${proposal.totalPrice}
- Delivery: ${proposal.deliveryDays} days
- Payment: ${proposal.paymentTerms}
- Warranty: ${proposal.warrantyMonths} months
- Completeness: ${proposal.completenessScore}%`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const parsed = JSON.parse(text);
    return {
      score: parsed.score || 0,
      reason: parsed.reason || 'Scored based on overall proposal quality',
    };
  }
}

export const aiService = new AIService();
