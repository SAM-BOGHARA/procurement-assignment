#!/bin/bash

# Seed RFPs Script
# This script creates sample RFPs in the database using natural language descriptions
# Usage: ./scripts/seed-rfps.sh

API_URL="http://localhost:5000/api"

echo "🌱 Seeding RFPs..."
echo "================================"

# RFP 1: Office Laptop Procurement
echo "Creating RFP 1: Office Laptop Procurement"
curl -X POST "${API_URL}/rfps/create" \
  -H "Content-Type: application/json" \
  -d '{
    "descriptionRaw": "We need to purchase 50 high-performance laptops for our growing development team. The laptops should have minimum 16GB RAM, 512GB SSD, and Intel i7 or equivalent processor with dedicated graphics card. We prefer devices with good build quality and at least 3 years warranty. Budget is around $125,000 USD. Please include details about bulk discounts, delivery timeline within 15 days, and after-sales support in your proposal. We prefer Net 30 payment terms."
  }'
echo -e "\n\n"

# RFP 2: Cloud Infrastructure Migration
echo "Creating RFP 2: Cloud Infrastructure Migration"
curl -X POST "${API_URL}/rfps/create" \
  -H "Content-Type: application/json" \
  -d '{
    "descriptionRaw": "Looking for a cloud service provider to migrate our on-premise infrastructure to the cloud. We have approximately 50 VMs, 20TB of data, and require 99.9% uptime SLA. Need complete migration support including planning, execution, and 6 months post-migration support with 12 months warranty. Security compliance (SOC2, ISO 27001) is mandatory. Budget is $250,000 USD with milestone-based payment terms. Project timeline is 90 days. Please provide detailed migration roadmap, cost breakdown, and timeline."
  }'
echo -e "\n\n"

# RFP 3: Network Equipment Upgrade
echo "Creating RFP 3: Network Equipment Upgrade"
curl -X POST "${API_URL}/rfps/create" \
  -H "Content-Type: application/json" \
  -d '{
    "descriptionRaw": "Seeking proposals for upgrading our enterprise network infrastructure. Requirements include 10 core switches (48-port, 10Gbps), 5 distribution switches, 50 access switches, and 10 wireless access points. Equipment should support VLAN, QoS, and centralized management. Installation and configuration services required within 30 days. Budget is $180,000 USD with 50% advance and 50% on completion payment terms. Prefer vendors with proven track record and 24/7 support. Need 5 years warranty on all equipment."
  }'
echo -e "\n\n"

# RFP 4: Cybersecurity Assessment & Implementation
echo "Creating RFP 4: Cybersecurity Assessment & Implementation"
curl -X POST "${API_URL}/rfps/create" \
  -H "Content-Type: application/json" \
  -d '{
    "descriptionRaw": "Request for proposal to conduct comprehensive security assessment of our IT infrastructure and implement recommended security measures. Scope includes vulnerability assessment, penetration testing, security policy review, firewall configuration, IDS/IPS implementation, and employee security training. Need detailed report with remediation plan and implementation roadmap. Project duration is 60 days with Net 45 payment terms. Budget allocated is $95,000 USD. Vendor should have CISSP/CEH certified professionals with 12 months support warranty."
  }'
echo -e "\n\n"

# RFP 5: Enterprise Software Licenses
echo "Creating RFP 5: Enterprise Software Licenses"
curl -X POST "${API_URL}/rfps/create" \
  -H "Content-Type: application/json" \
  -d '{
    "descriptionRaw": "Looking to purchase enterprise software licenses for 200 users. Requirements include email hosting with 50GB per user, office productivity suite (word processor, spreadsheet, presentation), cloud storage with 1TB per user, video conferencing platform, and collaboration tools. Prefer annual subscription model with volume discounts and annual prepaid payment terms. Need migration assistance from current platform and training for end users within 10 days. Budget is $85,000 USD with 12 months support included."
  }'
echo -e "\n\n"

echo "================================"
echo "✅ RFP seeding completed!"
echo "Total RFPs created: 5"
echo ""
echo "Note: RFPs are created in DRAFT status. Next steps:"
echo "1. View RFPs in the UI at http://localhost:3000/rfps"
echo "2. Send them to vendors via the UI"
echo "3. Simulate vendor responses at http://localhost:3000/simulate/:rfpId"
echo "4. Compare proposals using AI"
