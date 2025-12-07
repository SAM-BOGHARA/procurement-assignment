# Decisions & Assumptions

## Key Design Decisions

### 1. Database Schema Design
- **Three Core Models**: RFP, Vendor, Proposal
- **Relationships**:
  - RFP (1) ↔ (Many) Proposals
  - Vendor (1) ↔ (Many) Proposals
  - Composite unique key: (rfpId, vendorId) - one proposal per vendor per RFP
- **Status Lifecycle**:
  - RFP: DRAFT → PUBLISHED → UNDER_REVIEW → CLOSED
  - Proposal: PENDING → UNDER_REVIEW → ACCEPTED/REJECTED
- **Enums**: Type-safe status and currency values
- **Indexes**: 10 strategic indexes for query performance

### 2. AI Scoring Algorithm
- **Dual Scoring System**:
  - AI Score (0-100): Overall quality based on all factors
  - Completeness Score (0-100): How thorough the response is
- **Scoring Factors**:
  - Price competitiveness (weight: 30%)
  - Delivery time (weight: 20%)
  - Completeness of response (weight: 25%)
  - Terms compliance (weight: 15%)
  - Vendor reputation/details (weight: 10%)
- **AI Recommendation**: Prioritizes highest AI score, then considers price

### 3. Email Template System
- **Custom Template Engine**: Regex-based {{variable}} replacement
- **HTML Templates**:
  - rfp-request.html - Send RFP to vendors
  - proposal-received.html - Notify about received proposals
- **Template Caching**: Templates loaded once at startup
- **Test Mode**: EMAIL_TEST_MODE=true logs instead of sending

### 4. Caching Strategy
- **What's Cached**: AI comparison results for RFPs
- **Cache Key**: comparison:${rfpId}
- **Invalidation**: Auto-cleared when new proposal received
- **Why**: AI comparison is expensive (time + cost), results don't change unless proposals change

### 5. Frontend Optimization
- **Lazy Loading**: Vendors loaded only when "Send to Vendors" dialog opens
- **Disabled Actions**: Compare button disabled after loading (prevents redundant calls)
- **Scrollable Lists**: Vendor list in dialog has maxHeight with scroll
- **Tooltips**: Explain caching behavior and disabled states
- **Modular Components**: Navigation extracted, theme centralized

### 6. Vendor Deletion Protection
- **Backend Check**: Count proposals before deletion
- **Frontend UI**:
  - Delete button disabled if proposals exist
  - Tooltip explains why disabled
  - Shows proposal count in vendor table
- **Error Message**: "Cannot delete vendor with X proposals"

### 7. Natural Language Processing
- **RFP Creation**: Gemini extracts title, budget, lineItems, delivery, terms, warranty
- **Proposal Parsing**: Extracts pricing, line items, delivery, additional details
- **JSON Output**: Structured prompts for consistent JSON format
- **Error Handling**: Validates AI response, falls back gracefully

## Assumptions Made

### Email Assumptions
- **Vendor Replies**: Vendors reply with text in email body (not attachments for this MVP)
- **Email Format**: Free-form text, AI handles variability
- **Test Mode**: Development uses simulated responses instead of real email receiving
- **Send Service**: Resend handles email delivery reliability

### Data Assumptions
- **Currency Support**: USD, INR, EUR (expandable via enum)
- **Single Buyer**: No multi-tenant support (single user system)
- **Proposal Replacement**: Same vendor submitting again replaces previous (intentional upsert logic)
- **Status Transitions**: Automatic status updates (DRAFT→UNDER_REVIEW when proposals received)

### AI Assumptions
- **Model Capability**: Gemini can reliably parse structured procurement data
- **Token Limits**: RFP + proposals fit within context window
- **Consistency**: AI generates valid JSON with retry logic if needed
- **Scoring Objectivity**: AI provides consistent scoring across proposals

### Performance Assumptions
- **Scale**: Hundreds of RFPs, thousands of proposals (not millions)
- **Concurrent Users**: Single user (no race condition handling needed)
- **Database**: PostgreSQL handles expected load without sharding
- **Caching**: In-memory cache sufficient (no Redis implemented yet)


