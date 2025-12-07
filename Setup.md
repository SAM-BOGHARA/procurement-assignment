# Project Setup

## Prerequisites

### System Requirements
| Component | Version | Purpose | Installation |
|-----------|---------|---------|-------------|
| **Node.js** | 18.x or higher | Runtime for frontend & backend | [Download from nodejs.org](https://nodejs.org/) |
| **PostgreSQL** | 15.x or higher | Database server | [Download from postgresql.org](https://www.postgresql.org/download/) |
| **Docker** | Latest stable | Containerization (recommended) | [Get Docker](https://docs.docker.com/get-docker/) |
| **Docker Compose** | v2.0+ | Multi-container orchestration | Included with Docker Desktop |

### API Keys Required

#### 1. Google Gemini API Key
**Purpose**: AI processing for RFP parsing, proposal analysis, and scoring

**Setup Instructions**:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key (starts with `AIza...`)
4. **Important**: Keep this secure - it will be used in your `.env` file

#### 2. Resend API Key  
**Purpose**: Transactional email service for sending RFPs to vendors

**Setup Instructions**:
1. Sign up at [resend.com](https://resend.com)
2. Verify your email address
3. Go to API Keys in dashboard
4. Create a new API key
5. Copy the key (starts with `re_...`)

**Email Configuration**:
- **Development**: Use Resend's test domain (`onboarding@resend.dev`)
- **Production**: Add and verify your own domain

---

## Installation Steps

### Option 1: Docker Setup (Recommended)

Docker setup is recommended as it handles all dependencies automatically and ensures consistent environment across different machines.

#### Step 1: Clone Repository
```bash
git clone <your-repository-url>
cd ai-rfp
```

#### Step 2: Environment Configuration
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env file with your credentials
nano .env  # or use VS Code: code .env
```

**Required Environment Variables**:
```bash
# Database Configuration
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_secure_password_here
POSTGRES_DB=ai_rfp
DATABASE_URL=postgresql://postgres:your_secure_password_here@postgres:5432/ai_rfp

# AI Configuration
GEMINI_API_KEY=AIza_your_gemini_api_key_here

# Email Configuration
RESEND_API_KEY=re_your_resend_api_key_here
RESEND_FROM_EMAIL=noreply@yourdomain.com

# Development Settings
EMAIL_TEST_MODE=true
NODE_ENV=production
PORT=5000
```

#### Step 3: Build and Run
```bash
# Build and start all containers
docker-compose up -d --build

# Check if all services are running
docker-compose ps
```

**Expected Output**:
```
NAME               COMMAND                  SERVICE    STATUS
ai-rfp-backend     "docker-entrypoint.s…"   backend    Up
ai-rfp-frontend    "/docker-entrypoint.…"    frontend   Up  
ai-rfp-postgres    "docker-entrypoint.s…"    postgres   Up (healthy)
```

#### Step 4: Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Database**: localhost:5433 (external access)

#### Step 5: Verify Setup
```bash
# Test backend health
curl http://localhost:5000/api/health

# Expected response: {"status":"OK","timestamp":"..."}
```

---

### Option 2: Manual Setup

Use this option if you prefer to run services individually or don't want to use Docker.

#### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Edit .env with your database URL and API keys

# Generate Prisma client
npx prisma generate

# Push database schema (creates tables and indexes)
npx prisma db push

# Start development server
npm run dev
```

**Backend will be available at**: http://localhost:5000

#### Frontend Setup

```bash
# Open new terminal
cd frontend

# Install dependencies  
npm install

# Copy environment file (optional - has defaults)
cp .env.example .env

# Start development server
npm run dev
```

**Frontend will be available at**: http://localhost:5173

#### Database Setup
You'll need to set up PostgreSQL manually:

```sql
-- Connect to PostgreSQL and create database
CREATE DATABASE ai_rfp;
CREATE USER rfp_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE ai_rfp TO rfp_user;
```

Update your `DATABASE_URL` in `.env`:
```bash
DATABASE_URL=postgresql://rfp_user:secure_password@localhost:5432/ai_rfp
```

---

## Email Configuration

### Resend Setup (Recommended)

#### Development Configuration
```bash
# In your .env file
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=onboarding@resend.dev  # Use Resend's test domain
EMAIL_TEST_MODE=true  # Logs emails to console instead of sending
```

#### Production Configuration
1. **Add Your Domain** in Resend dashboard
2. **Verify Domain** by adding DNS records
3. **Update Environment**:
```bash
RESEND_FROM_EMAIL=noreply@yourdomain.com
EMAIL_TEST_MODE=false
```

### Email Test Mode

For development and testing, enable test mode:

```bash
EMAIL_TEST_MODE=true
```

**What happens in test mode**:
- Emails are logged to console instead of being sent
- Email content and recipients are displayed in backend logs
- No actual emails are delivered (safe for testing)

**View test emails**:
```bash
# Watch backend logs in Docker
docker-compose logs -f backend

# Or in manual setup
# Check your backend terminal for email logs
```

---

## Running Locally

### Docker Commands

#### Start Services
```bash
# Start all services in detached mode
docker-compose up -d

# Start with build (after code changes)
docker-compose up -d --build

# Start specific service
docker-compose up -d backend
```

#### Monitor Services
```bash
# View all service status
docker-compose ps

# View logs for all services
docker-compose logs

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

#### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (resets database)
docker-compose down -v
```

#### Useful Docker Commands
```bash
# Restart a specific service
docker-compose restart backend

# Execute commands in running container
docker-compose exec backend npm run prisma:studio

# View real-time logs
docker-compose logs -f --tail=100
```

### Manual Commands

#### Terminal 1: Backend
```bash
cd backend
npm run dev

# Backend runs on: http://localhost:5000
# API available at: http://localhost:5000/api
```

#### Terminal 2: Frontend  
```bash
cd frontend
npm run dev

# Frontend runs on: http://localhost:5173
# Will auto-open browser
```

#### Terminal 3: Database (if manual PostgreSQL)
```bash
# Connect to database
psql -h localhost -U postgres -d ai_rfp

# View tables
\dt

# Exit
\q
```

### Accessing Services

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:3000 (Docker)<br/>http://localhost:5173 (Manual) | React application UI |
| **Backend API** | http://localhost:5000/api | REST API endpoints |
| **Health Check** | http://localhost:5000/api/health | Verify backend is running |
| **PostgreSQL** | localhost:5433 (Docker)<br/>localhost:5432 (Manual) | Database connection |

---

## Seed Data Scripts

### Overview
We provide seed scripts to populate your database with sample data for testing and demonstration.

### Available Scripts

#### 1. Vendor Seeding
**File**: `./scripts/seed-vendors.sh`
**Creates**: 8 sample vendors with realistic company information

**Vendors Created**:
- Tech Solutions Inc. (San Jose, CA)
- Global Hardware Supply (Austin, TX) 
- CloudTech Services (Seattle, WA)
- SecureNet Solutions (Boston, MA)
- DataCore Systems (New York, NY)
- Office Essentials Co. (Chicago, IL)
- Network Pro Solutions (Denver, CO)
- Prime Tech Distributors (Atlanta, GA)

#### 2. RFP Seeding
**File**: `./scripts/seed-rfps.sh`
**Creates**: 5 sample RFPs with different procurement scenarios

**RFPs Created**:
1. **Office Laptop Procurement** - 50 laptops for dev team ($125,000)
2. **Cloud Infrastructure Migration** - Cloud migration services ($250,000)
3. **Network Equipment Upgrade** - Enterprise networking gear ($180,000)
4. **Cybersecurity Assessment** - Security audit and implementation ($95,000)
5. **Enterprise Software Licenses** - Productivity software for 200 users ($85,000)

### How to Use Seed Scripts

#### Prerequisites
- Application must be running (Docker or manual)
- Backend API should be accessible at http://localhost:5000/api

#### Execute Scripts
```bash
# Make scripts executable (if needed)
chmod +x scripts/*.sh

# Seed vendors first
./scripts/seed-vendors.sh

# Then seed RFPs
./scripts/seed-rfps.sh
```

#### Expected Output
```bash
🌱 Seeding Vendors...
================================
Creating Vendor 1: Tech Solutions Inc.
{"success":true,"data":{"id":"vendor-id-1",...}}

Creating Vendor 2: Global Hardware Supply
{"success":true,"data":{"id":"vendor-id-2",...}}
...
✅ Vendor seeding completed!
Total vendors created: 8
```

#### Verify Seeded Data
1. **Open Frontend**: http://localhost:3000
2. **Go to Vendors Page**: Should show 8 vendors
3. **Go to All RFPs Page**: Should show 5 RFPs in DRAFT status
4. **Test Workflow**:
   - Open an RFP → Send to Vendors → Simulate Responses → Compare Proposals

### Manual Data Entry (Alternative)

If you prefer not to use seed scripts:

1. **Add Vendors**:
   - Go to "Vendors" page
   - Click "Add Vendor"
   - Fill in: Name, Email, Phone, Address

2. **Create RFPs**:
   - Go to home page
   - Enter natural language description:
     ```
     "I need to buy 20 laptops with 16GB RAM and 10 monitors. 
     Budget is $30,000. Need delivery in 2 weeks. Payment terms net 30."
     ```
   - AI will parse this into structured RFP

---

## Troubleshooting

### Common Issues

#### 1. Port Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Find process using the port
lsof -ti:3000

# Kill the process
kill -9 <process_id>

# Or use different port
docker-compose down && docker-compose up -d
```

#### 2. Database Connection Error
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solutions**:
- **Docker**: Ensure PostgreSQL container is running: `docker-compose ps`
- **Manual**: Start PostgreSQL service: `brew services start postgresql`
- **Check URL**: Verify `DATABASE_URL` in `.env` matches your setup

#### 3. API Key Errors
**Error**: `Error: Gemini API key not found`

**Solution**:
- Verify `.env` file has correct `GEMINI_API_KEY`
- Restart backend service after updating `.env`
- Check API key is valid at [Google AI Studio](https://makersuite.google.com)

#### 4. Email Sending Fails
**Error**: `Email sending failed`

**Solution**:
- For development: Set `EMAIL_TEST_MODE=true`
- Verify `RESEND_API_KEY` is correct
- Check Resend dashboard for quota/errors

#### 5. Frontend Build Errors
**Error**: `Module not found` or build failures

**Solution**:
```bash
# Clear node modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install

# Clear build cache
npm run build --force
```

### Getting Help

1. **Check Logs**:
   ```bash
   # Docker
   docker-compose logs -f backend
   docker-compose logs -f frontend
   
   # Manual - check terminal outputs
   ```

2. **Verify Environment**:
   ```bash
   # Check if all env vars are loaded
   docker-compose exec backend env | grep -E "(GEMINI|RESEND|DATABASE)"
   ```

3. **Database Connection Test**:
   ```bash
   # Test database connectivity
   docker-compose exec backend npm run prisma:studio
   # Should open Prisma Studio in browser
   ```

### Reset Everything
If you need to start fresh:

```bash
# Stop and remove all containers and volumes
docker-compose down -v

# Remove all Docker images (optional)
docker-compose down --rmi all

# Start fresh
docker-compose up -d --build

# Re-run seed scripts
./scripts/seed-vendors.sh
./scripts/seed-rfps.sh
```

---

## Next Steps

After successful setup:

1. **Test Basic Workflow**:
   - Create an RFP using natural language
   - Add/view vendors 
   - Send RFP to vendors
   - Simulate vendor responses
   - Compare proposals with AI

2. **Explore Features**:
   - AI-powered RFP parsing
   - Proposal scoring (AI + completeness scores)
   - Email templates
   - Vendor management with deletion protection

3. **Development**:
   - Code is in `/frontend` and `/backend` directories
   - Hot reload enabled for both services
   - Database schema in `/backend/prisma/schema.prisma`

4. **Production Deployment**:
   - Update environment variables for production
   - Configure custom domain for emails
   - Set `EMAIL_TEST_MODE=false`
   - Use production database
