# Tech Stack

## Backend
- **Runtime**: Node.js 18
- **Framework**: Express.js 4.x
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL 15 Alpine
- **ORM**: Prisma 5.x (with type-safe queries)
- **AI Provider**: Google Gemini (gemini-2.0-flash-lite model)
- **Email Service**: Resend (transactional emails)

**Key Libraries**:
- @google/generative-ai - Gemini SDK
- resend - Email service SDK
- cors - Cross-origin resource sharing
- helmet - Security headers
- morgan - HTTP logging
- dotenv - Environment variables

## Frontend
- **Library**: React 18
- **Build Tool**: Vite 5.x (fast dev server)
- **Language**: TypeScript 5.x
- **UI Framework**: Material-UI (MUI) v5
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Hooks (useState, useEffect)
- **Icons**: Material Icons

## Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose (3 services)
- **Web Server**: Nginx Alpine (serves frontend)

## Database Details
PostgreSQL 15 Alpine with:
- 3 Custom Enums (RfpStatus, ProposalStatus, Currency)
- 10 Performance Indexes (foreign keys, composite, query patterns)
- JSONB columns for flexible AI-parsed datax`
- Referential integrity with foreign keys

## Why This Stack?
- **SQL vs NoSQL Decision**: PostgreSQL chosen for structured relational data, ACID transactions, complex queries with JOINs
- **Gemini vs OpenAI**: Cost-effective, fast (flash model), good structured output
- **Resend vs Nodemailer**: Simple API, reliable delivery, no SMTP config needed
- **React + Vite**: Modern, fast development experience
- **TypeScript**: Type safety across full stack


### AI Integration

#### **Google Gemini API (gemini-2.0-flash-lite)**
**Purpose**: AI processing for RFP parsing, proposal scoring, and comparison  
**Why Chosen Over OpenAI**:
- **Cost Efficiency**: Lower pricing for high-volume requests
- **Speed**: Fast response times for real-time features
- **JSON Mode**: Structured output for parsing tasks
- **Context Window**: Large context for complex RFP documents
- **Google Cloud Integration**: Potential for future scaling

**AI Capabilities**:
```typescript
// RFP Natural Language Parsing
Input: "I need 20 laptops with 16GB RAM, budget $50k, need by Dec 15"
Output: {
  title: "Laptop Procurement",
  description: "Procurement of 20 laptops with 16GB RAM",
  budget: 50000,
  deadline: "2024-12-15",
  requirements: "20 laptops, 16GB RAM minimum"
}

// Proposal Scoring (0-100)
- Technical compliance score
- Budget alignment score  
- Timeline feasibility score
- Vendor reputation factor

// Proposal Comparison
- Side-by-side feature analysis
- Recommendation with reasoning
- Risk assessment per proposal
```

**AI Service Architecture**:
```typescript
class GeminiService {
  async parseRFP(naturalLanguage: string): Promise<RFPData>
  async scoreProposal(rfp: RFP, proposal: Proposal): Promise<number>
  async compareProposals(rfp: RFP, proposals: Proposal[]): Promise<ComparisonResult[]>
}
```

### Email Service

#### **Resend**
**Purpose**: Transactional email service for vendor communications  
**Why Chosen Over Alternatives**:
- **Developer Experience**: Simple API, excellent documentation
- **Reliability**: 99.9% delivery rate with real-time analytics
- **Cost**: Generous free tier (3k emails/month)
- **Modern**: Built for developers, not legacy enterprise
- **Features**: HTML templates, webhooks, domain verification

**vs SendGrid**: Simpler pricing, better DX  
**vs Amazon SES**: Easier setup, no AWS complexity  
**vs Mailgun**: Modern API design, better TypeScript support

**Email Template System**:
```typescript
// HTML templates with variable replacement
const template = `
<h1>RFP: {{rfpTitle}}</h1>
<p>Dear {{vendorName}},</p>
<p>We invite you to submit a proposal for: {{rfpDescription}}</p>
<p><strong>Budget:</strong> {{budget}} {{currency}}</p>
<p><strong>Deadline:</strong> {{deadline}}</p>
`;

// Test mode for development
if (process.env.EMAIL_TEST_MODE === 'true') {
  console.log('📧 EMAIL (Test Mode):', { to, subject, html });
} else {
  await resend.emails.send({ to, subject, html });
}
```

---

## Future Technology Considerations

### **Potential Upgrades**

#### **1. AI Service Expansion**:
```typescript
// Multi-model approach for better accuracy
interface AIService {
  parseRFP(text: string): Promise<RFPData>;
  scoreProposal(rfp: RFP, proposal: Proposal): Promise<number>;
}

class MultiModelAI implements AIService {
  private gemini = new GeminiService();
  private openai = new OpenAIService();
  
  async parseRFP(text: string): Promise<RFPData> {
    // Use both models and combine results
    const [geminiResult, openaiResult] = await Promise.all([
      this.gemini.parseRFP(text),
      this.openai.parseRFP(text)
    ]);
    return this.combineResults(geminiResult, openaiResult);
  }
}
```

This architecture provides a solid foundation for an enterprise RFP management system while maintaining simplicity and developer productivity.
