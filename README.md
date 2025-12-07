# AI-RFP Platform

A modern Request for Proposal (RFP) management platform powered by AI to streamline procurement processes. This platform transforms how organizations create, distribute, and evaluate RFPs through intelligent automation and natural language processing.

## 🚀 Overview

The AI-RFP platform addresses common procurement challenges by:
- **Automating RFP Creation**: Convert natural language descriptions into structured RFPs
- **Streamlining Vendor Management**: Centralized vendor database with communication history
- **Intelligent Proposal Analysis**: AI-powered scoring and comparative analysis
- **Email Automation**: Automated RFP distribution with tracking
- **Smart Decision Support**: Data-driven proposal recommendations

## ✨ Key Features

### 🤖 AI-Powered RFP Processing
- **Natural Language Parsing**: Transform casual descriptions into structured RFP data
- **Intelligent Scoring**: Multi-criteria proposal evaluation (0-100 scale)
- **Comparative Analysis**: Side-by-side proposal comparison with recommendations
- **Completeness Assessment**: Automated evaluation of proposal thoroughness

### 📊 Comprehensive Management
- **Vendor Database**: Complete vendor lifecycle management with deletion protection
- **Email Integration**: Professional email templates with variable replacement
- **Status Tracking**: Real-time RFP workflow status monitoring
- **Data Export**: Structured data for reporting and analysis

### 🔧 Developer Experience
- **Full TypeScript Stack**: End-to-end type safety
- **Docker Containerization**: Consistent development environment
- **Hot Reload**: Fast development iteration
- **Comprehensive API**: RESTful API with detailed documentation

## 📋 Documentation

Comprehensive documentation is available for all aspects of the platform:

| Document | Description | Content |
|----------|-------------|---------|
| **[Setup Guide](Setup.md)** | Complete installation and configuration | Prerequisites, Docker setup, environment configuration, seed data |
| **[Tech Stack](TechStack.md)** | Technical architecture and decisions | Frontend/backend technologies, database design, performance considerations |
| **[API Documentation](APIDocumentation.md)** | Complete API reference | All endpoints, request/response formats, Postman collection |
| **[Decisions & Assumptions](Decisions&Assumptions.md)** | Architectural decisions and trade-offs | Technology choices, design decisions, limitations, future considerations |
| **[AI Tools Usage](AiToolsUsage.md)** | AI integration and productivity impact | Development AI tools, product AI features, lessons learned |

## 🛠️ Tech Stack

### Frontend Architecture
- **React 18** + **TypeScript** - Modern UI development
- **Material-UI (MUI)** - Professional design system
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing

### Backend Infrastructure  
- **Node.js** + **Express** + **TypeScript** - API server
- **Prisma ORM** - Type-safe database operations
- **PostgreSQL 15** - Robust relational database
- **Docker Compose** - Multi-container orchestration

### External Services
- **Google Gemini AI** - Natural language processing and analysis
- **Resend** - Transactional email delivery
- **Docker** - Containerization and deployment

## 🚦 Quick Start

### Prerequisites
- **Node.js 18+** - JavaScript runtime
- **Docker & Docker Compose** - Container management
- **Google Gemini API Key** - AI processing ([Get API Key](https://makersuite.google.com/app/apikey))
- **Resend API Key** - Email service ([Sign up](https://resend.com))

### Installation

1. **Clone Repository**
```bash
git clone <repository-url>
cd ai-rfp
```

2. **Environment Setup**
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. **Start Application**
```bash
# Start all services with Docker
docker-compose up -d --build

# Or run manually
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```

4. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

5. **Seed Sample Data**
```bash
# Create sample vendors and RFPs
./scripts/seed-vendors.sh
./scripts/seed-rfps.sh
```

### Environment Configuration

```bash
# Database Configuration
DATABASE_URL=postgresql://postgres:your_password@postgres:5432/ai_rfp

# AI Service Configuration  
GEMINI_API_KEY=AIza_your_gemini_api_key_here

# Email Service Configuration
RESEND_API_KEY=re_your_resend_api_key_here
RESEND_FROM_EMAIL=noreply@yourdomain.com
EMAIL_TEST_MODE=true  # Set to false for production

# Application Settings
NODE_ENV=production
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

## 🎯 Core Workflows

### 1. Creating an RFP
```typescript
// Natural language input
"I need to buy 20 laptops with 16GB RAM and 10 monitors. 
Budget is $50,000. Need delivery in 2 weeks."

// AI-parsed output
{
title: "Laptop and Monitor Procurement",
budget: 50000,
currency: "USD", 
deadline: "2024-02-01",
requirements: {
    laptops: { quantity: 20, memory: "16GB RAM" },
    monitors: { quantity: 10 },
    delivery: "2 weeks"
}
}
```

### 2. Vendor Management
- Add vendors with contact information
- Send RFPs to selected vendors automatically
- Track email delivery and response rates
- Protection against deleting vendors with active proposals

### 3. Proposal Evaluation
- **AI Scoring**: Automated 0-100 scoring based on multiple criteria
- **Completeness Score**: Assessment of how thoroughly requirements are addressed
- **Comparative Analysis**: Side-by-side evaluation with strengths/weaknesses
- **Recommendation Engine**: AI-powered suggestions with reasoning

## 📊 API Overview

### Core Endpoints

#### RFP Management
```bash
GET    /api/rfps                    # List all RFPs
POST   /api/rfps/create            # Create RFP with AI parsing
GET    /api/rfps/:id               # Get RFP details
POST   /api/rfps/:id/send          # Send to vendors
POST   /api/rfps/:id/compare       # AI comparison
```

#### Vendor Operations
```bash
GET    /api/vendors                # List vendors
POST   /api/vendors               # Create vendor
PUT    /api/vendors/:id           # Update vendor
DELETE /api/vendors/:id           # Delete with protection
```

#### Proposal Processing
```bash
GET    /api/proposals             # List all proposals
POST   /api/proposals             # Submit proposal
GET    /api/proposals/:id         # Detailed proposal view
```

See **[API Documentation](APIDocumentation.md)** for complete endpoint details and Postman collection.

## 🎨 UI Features

### Modern Design System
- **Material-UI Components**: Professional, accessible interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Support**: Built-in theme switching capability
- **Consistent Styling**: Centralized theme configuration

### User Experience
- **Smart Button States**: Disabled states prevent duplicate actions
- **Loading Indicators**: Clear feedback for AI operations
- **Error Handling**: Graceful error messages and recovery
- **Optimistic Updates**: Immediate UI feedback

### Component Architecture
```typescript
// Modular component structure
/src
/components
    - Navigation.tsx        # Main navigation bar
    - ProposalComparison.tsx # AI comparison results
/pages  
    - HomePage.tsx          # RFP creation and dashboard
    - RFPDetailPage.tsx     # RFP management interface
    - VendorsPage.tsx       # Vendor management
/theme
    - theme.ts              # Centralized MUI theme
```

## 🔧 Development

### Local Development Commands

```bash
# Docker Development
docker-compose up -d              # Start all services
docker-compose logs -f backend    # View backend logs
docker-compose logs -f frontend   # View frontend logs
docker-compose down               # Stop all services

# Manual Development
cd backend && npm run dev         # Start backend
cd frontend && npm run dev        # Start frontend

# Database Operations
npx prisma generate               # Generate Prisma client
npx prisma db push                # Apply schema changes
npx prisma studio                 # Visual database browser
```

### Testing & Quality

```bash
# Code Quality
npm run lint                      # ESLint checking
npm run type-check                # TypeScript validation
npm run build                     # Production build test

# Database Testing
./scripts/seed-vendors.sh         # Create test vendors
./scripts/seed-rfps.sh            # Create test RFPs
```

## 🚀 Deployment

### Production Deployment

1. **Environment Setup**
```bash
cp .env.example .env.production
# Configure production values:
# - Production database URL
# - Production email domain  
# - Set EMAIL_TEST_MODE=false
# - Configure CORS_ORIGIN
```

2. **Docker Production**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

3. **Health Verification**
```bash
curl https://your-domain.com/api/health
```

### Infrastructure Requirements
- **Minimum**: 1 vCPU, 2GB RAM, 20GB storage
- **Recommended**: 2 vCPU, 4GB RAM, 50GB storage
- **Database**: PostgreSQL 15+ with backup strategy
- **SSL**: Required for email domain verification

## 📈 Performance & Scalability

### Current Capacity
- **Concurrent Users**: 50+ simultaneous users
- **RFPs**: 10,000+ per year
- **Vendors**: 1,000+ active vendors
- **AI Operations**: 60 requests/minute (Gemini rate limit)

### Scaling Strategy
- **Database**: Read replicas for query scaling
- **Backend**: Horizontal scaling with load balancer
- **Caching**: Redis for AI result caching
- **CDN**: Asset delivery optimization

See **[Tech Stack Documentation](TechStack.md)** for detailed scaling considerations.

## 🔐 Security Features

### Current Implementation
- **Input Validation**: Comprehensive request validation with Zod
- **SQL Injection Protection**: Prisma ORM parameterized queries
- **CORS Configuration**: Restricted to configured origins
- **Environment Variables**: Secure credential management

### Production Security Roadmap
- **Authentication**: JWT-based user authentication
- **Authorization**: Role-based access control
- **Rate Limiting**: API request throttling
- **Audit Logging**: Complete action tracking

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and test thoroughly
4. Commit: `git commit -m 'Add amazing feature'`
5. Push: `git push origin feature/amazing-feature`
6. Create Pull Request

### Code Standards
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code quality enforcement
- **Prettier**: Consistent code formatting
- **Conventional Commits**: Structured commit messages

## 📚 Learning Resources

### Understanding the Platform
1. **Start with**: [Setup Guide](Setup.md) for installation
2. **Then read**: [Tech Stack](TechStack.md) for architecture overview
3. **API Reference**: [API Documentation](APIDocumentation.md) for integration
4. **Deep dive**: [Decisions & Assumptions](Decisions&Assumptions.md) for design rationale
5. **AI Insights**: [AI Tools Usage](AiToolsUsage.md) for AI development impact

### Key Technologies
- [React 18 Documentation](https://react.dev/)
- [Material-UI Components](https://mui.com/)
- [Prisma ORM Guide](https://www.prisma.io/docs)
- [Google Gemini API](https://ai.google.dev/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Troubleshooting

### Common Issues
- **Port conflicts**: Change ports in docker-compose.yml
- **Database connection**: Verify DATABASE_URL format
- **API keys**: Ensure Gemini and Resend keys are valid
- **Email delivery**: Check EMAIL_TEST_MODE setting

### Getting Help
1. Check the [Setup Guide](Setup.md) troubleshooting section
2. Review [API Documentation](APIDocumentation.md) for endpoint details
3. Examine Docker logs: `docker-compose logs -f`
4. Verify health endpoint: `curl http://localhost:5000/api/health`

### Debug Commands
```bash
# Check service status
docker-compose ps

# View application logs
docker-compose logs --tail=50 backend
docker-compose logs --tail=50 frontend

# Database connectivity test
docker-compose exec backend npx prisma db pull

# Reset everything
docker-compose down -v && docker-compose up -d --build
```

---

**Built with ❤️ using modern web technologies and AI-powered innovation**