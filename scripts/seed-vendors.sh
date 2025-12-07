#!/bin/bash

# Seed Vendors Script
# This script creates sample vendors in the database
# Usage: ./scripts/seed-vendors.sh

API_URL="http://localhost:5000/api"

echo "🌱 Seeding Vendors..."
echo "================================"

# Vendor 1: Tech Solutions Inc.
echo "Creating Vendor 1: Tech Solutions Inc."
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Solutions Inc.",
    "email": "contact@techsolutions.com",
    "phone": "+1-555-0101",
    "address": "123 Silicon Valley Blvd, San Jose, CA 95110"
  }'
echo -e "\n"

# Vendor 2: Global Hardware Supply
echo "Creating Vendor 2: Global Hardware Supply"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Global Hardware Supply",
    "email": "sales@globalhardware.com",
    "phone": "+1-555-0202",
    "address": "456 Industrial Park Rd, Austin, TX 78701"
  }'
echo -e "\n"

# Vendor 3: CloudTech Services
echo "Creating Vendor 3: CloudTech Services"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "CloudTech Services",
    "email": "info@cloudtech.com",
    "phone": "+1-555-0303",
    "address": "789 Cloud Ave, Seattle, WA 98101"
  }'
echo -e "\n"

# Vendor 4: SecureNet Solutions
echo "Creating Vendor 4: SecureNet Solutions"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "SecureNet Solutions",
    "email": "contact@securenet.com",
    "phone": "+1-555-0404",
    "address": "321 Cyber Security Lane, Boston, MA 02101"
  }'
echo -e "\n"

# Vendor 5: DataCore Systems
echo "Creating Vendor 5: DataCore Systems"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "DataCore Systems",
    "email": "sales@datacore.com",
    "phone": "+1-555-0505",
    "address": "555 Database Dr, New York, NY 10001"
  }'
echo -e "\n"

# Vendor 6: Office Essentials Co.
echo "Creating Vendor 6: Office Essentials Co."
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Office Essentials Co.",
    "email": "orders@officeessentials.com",
    "phone": "+1-555-0606",
    "address": "888 Supply Chain St, Chicago, IL 60601"
  }'
echo -e "\n"

# Vendor 7: Network Pro Solutions
echo "Creating Vendor 7: Network Pro Solutions"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Network Pro Solutions",
    "email": "support@networkpro.com",
    "phone": "+1-555-0707",
    "address": "999 Router Rd, Denver, CO 80201"
  }'
echo -e "\n"

# Vendor 8: Prime Tech Distributors
echo "Creating Vendor 8: Prime Tech Distributors"
curl -X POST "${API_URL}/vendors" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prime Tech Distributors",
    "email": "info@primetech.com",
    "phone": "+1-555-0808",
    "address": "111 Distribution Center, Atlanta, GA 30301"
  }'
echo -e "\n"

echo "================================"
echo "✅ Vendor seeding completed!"
echo "Total vendors created: 8"
