# API Documentation

## Overview

Base URL: `http://localhost:5000/api`

All endpoints return JSON with the following structure:
- Success: `{ success: true, data: {...} }`
- Route errors (404, validation): `{ success: false, error: "error message" }`
- Server errors (500): `{ success: false, error: { message: "..." } }`

---

## Health Check

### GET /api/health

Check if API is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-07T05:44:36.693Z",
  "environment": "production"
}
```

---

## RFP Endpoints

### POST /api/rfps/create

Create a new RFP using natural language description (AI parsing).

**Request Body:**
```json
{
  "descriptionRaw": "I need to procure 50 laptops with at least 16GB RAM, 512GB SSD. Budget around $150,000."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cmiup5jyo0000omotdyh5daq3",
    "title": "Laptop Procurement",
    "descriptionRaw": "I need 10 laptops with 16GB RAM and 512GB SSD. Budget is $25000.",
    "structuredJson": {
      "title": "Laptop Procurement",
      "budget": 25000,
      "lineItems": [
        {
          "name": "Laptops",
          "specs": "16GB RAM, 512GB SSD",
          "quantity": 10
        }
      ],
      "deliveryDays": null,
      "paymentTerms": null,
      "warrantyMonths": null
    },
    "lineItems": [
      {
        "name": "Laptops",
        "specs": "16GB RAM, 512GB SSD",
        "quantity": 10
      }
    ],
    "budget": 25000,
    "currency": "USD",
    "deliveryDays": null,
    "paymentTerms": null,
    "warrantyMonths": null,
    "extras": null,
    "status": "DRAFT",
    "comparisonAnalysis": null,
    "comparisonData": null,
    "recommendedVendorId": null,
    "comparisonGeneratedAt": null,
    "createdAt": "2025-12-07T05:50:00.000Z",
    "updatedAt": "2025-12-07T05:50:00.000Z",
    "proposals": []
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Please provide a detailed description (at least 20 characters)"
}
```

---

### GET /api/rfps

Get all RFPs.

**Query Parameters:**
- `status` (optional): Filter by status (DRAFT, SENT, RECEIVED, EVALUATED)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "cmiup5jyo0000omotdyh5daq3",
      "title": "Laptop Procurement",
      "descriptionRaw": "I need 10 laptops with 16GB RAM and 512GB SSD. Budget is $25000.",
      "structuredJson": {
        "title": "Laptop Procurement",
        "budget": 25000,
        "lineItems": [
          {
            "name": "Laptops",
            "specs": "16GB RAM, 512GB SSD",
            "quantity": 10
          }
        ]
      },
      "lineItems": [
        {
          "name": "Laptops",
          "specs": "16GB RAM, 512GB SSD",
          "quantity": 10
        }
      ],
      "budget": 25000,
      "currency": "USD",
      "deliveryDays": null,
      "paymentTerms": null,
      "warrantyMonths": null,
      "extras": null,
      "status": "DRAFT",
      "comparisonAnalysis": null,
      "comparisonData": null,
      "recommendedVendorId": null,
      "comparisonGeneratedAt": null,
      "createdAt": "2025-12-07T05:50:00.000Z",
      "updatedAt": "2025-12-07T05:50:00.000Z",
      "proposals": []
    }
  ]
}
```

---

### GET /api/rfps/:id

Get specific RFP with proposals and vendors.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cmiup5jyo0000omotdyh5daq3",
    "title": "Laptop Procurement",
    "descriptionRaw": "I need 10 laptops with 16GB RAM and 512GB SSD. Budget is $25000.",
    "structuredJson": {
      "title": "Laptop Procurement",
      "budget": 25000,
      "lineItems": [
        {
          "name": "Laptops",
          "specs": "16GB RAM, 512GB SSD",
          "quantity": 10
        }
      ]
    },
    "lineItems": [
      {
        "name": "Laptops",
        "specs": "16GB RAM, 512GB SSD",
        "quantity": 10
      }
    ],
    "budget": 25000,
    "currency": "USD",
    "deliveryDays": null,
    "paymentTerms": null,
    "warrantyMonths": null,
    "extras": null,
    "status": "RECEIVED",
    "comparisonAnalysis": null,
    "comparisonData": null,
    "recommendedVendorId": null,
    "comparisonGeneratedAt": null,
    "createdAt": "2025-12-07T05:50:00.000Z",
    "updatedAt": "2025-12-07T06:00:00.000Z",
    "proposals": [
      {
        "id": "prop_abc123",
        "rfpId": "cmiup5jyo0000omotdyh5daq3",
        "vendorId": "vendor_xyz789",
        "details": {
          "pricing": { "total": 23000 },
          "specifications": { "model": "Dell Latitude 5520" }
        },
        "score": 85,
        "completenessScore": 90,
        "status": "PENDING",
        "submittedAt": "2025-12-07T05:55:00.000Z",
        "createdAt": "2025-12-07T05:55:00.000Z",
        "updatedAt": "2025-12-07T05:55:00.000Z",
        "vendor": {
          "id": "vendor_xyz789",
          "name": "Tech Solutions Inc.",
          "email": "sales@techsolutions.com",
          "phone": "+1-555-0101",
          "address": "123 Silicon Valley Blvd, San Jose, CA 95110"
        }
      }
    ],
    "vendorRfps": [
      {
        "rfpId": "cmiup5jyo0000omotdyh5daq3",
        "vendorId": "vendor_xyz789",
        "sentAt": "2025-12-07T05:52:00.000Z"
      }
    ]
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "RFP not found"
}
```

---

### PUT /api/rfps/:id

Update RFP fields.

**Request Body:**
```json
{
  "title": "Updated Laptop Procurement",
  "budget": 160000,
  "status": "DRAFT"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cmiup5jyo0000omotdyh5daq3",
    "title": "Updated Laptop Procurement",
    "descriptionRaw": "I need 15 laptops with 16GB RAM and 512GB SSD. Budget is $30000.",
    "structuredJson": {
      "title": "Updated Laptop Procurement",
      "budget": 30000,
      "lineItems": [
        {
          "name": "Laptops",
          "specs": "16GB RAM, 512GB SSD",
          "quantity": 15
        }
      ]
    },
    "lineItems": [
      {
        "name": "Laptops",
        "specs": "16GB RAM, 512GB SSD",
        "quantity": 15
      }
    ],
    "budget": 30000,
    "currency": "USD",
    "deliveryDays": 30,
    "paymentTerms": "Net 30",
    "warrantyMonths": 24,
    "extras": null,
    "status": "DRAFT",
    "comparisonAnalysis": null,
    "comparisonData": null,
    "recommendedVendorId": null,
    "comparisonGeneratedAt": null,
    "createdAt": "2025-12-07T05:50:00.000Z",
    "updatedAt": "2025-12-07T06:10:00.000Z"
  }
}
```

---

### DELETE /api/rfps/:id

Delete RFP and all associated proposals.

**Response:**
```json
{
  "success": true,
  "message": "RFP deleted successfully"
}
```

---

### GET /api/rfps/:id/comparison

Get AI-powered comparison of proposals for an RFP.

**Response:**
```json
{
  "success": true,
  "data": {
    "proposals": [
      {
        "id": "prop_abc123",
        "rfpId": "cmiup5jyo0000omotdyh5daq3",
        "vendorId": "vendor_xyz789",
        "details": {
          "pricing": { "total": 23000 },
          "specifications": { "model": "Dell Latitude 5520" }
        },
        "score": 85,
        "completenessScore": 90,
        "status": "PENDING",
        "submittedAt": "2025-12-07T05:55:00.000Z",
        "createdAt": "2025-12-07T05:55:00.000Z",
        "updatedAt": "2025-12-07T05:55:00.000Z",
        "content": "Raw email response from vendor...",
        "vendor": {
          "id": "vendor_xyz789",
          "name": "Tech Solutions Inc.",
          "email": "sales@techsolutions.com",
          "phone": "+1-555-0101",
          "address": "123 Silicon Valley Blvd, San Jose, CA 95110"
        }
      }
    ],
    "analysis": "Tech Solutions Inc. offers the best overall value with competitive pricing at $23,000...",
    "recommendation": {
      "vendorId": "vendor_xyz789",
      "reasoning": "Best combination of price, quality, and delivery timeline"
    }
  }
}
```

**Response (No proposals):**
```json
{
  "success": true,
  "data": {
    "proposals": [],
    "analysis": "No proposals have been submitted yet.",
    "recommendation": null
  }
}
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/api/rfps/cmiumnhby0002fn2x9304c5r0/comparison
```

---

## Vendor Endpoints

### POST /api/vendors

Create a new vendor.

**Request Body:**
```json
{
  "name": "Tech Solutions Inc.",
  "email": "sales@techsolutions.com",
  "phone": "+1-555-123-4567",
  "address": "123 Tech Street, San Jose, CA 95110"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "vendor_xyz789",
    "name": "Tech Solutions Inc.",
    "contactName": null,
    "email": "sales@techsolutions.com",
    "phone": "+1-555-123-4567",
    "address": "123 Tech Street, San Jose, CA 95110",
    "notes": null,
    "extras": null,
    "createdAt": "2024-01-10T09:00:00.000Z",
    "updatedAt": "2024-01-10T09:00:00.000Z"
  }
}
```

---

### GET /api/vendors

Get all vendors.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "vendor_xyz789",
      "name": "Tech Solutions Inc.",
      "contactName": null,
      "email": "sales@techsolutions.com",
      "phone": "+1-555-123-4567",
      "address": "123 Tech Street, San Jose, CA 95110",
      "notes": null,
      "extras": null,
      "createdAt": "2024-01-10T09:00:00.000Z",
      "updatedAt": "2024-01-10T09:00:00.000Z",
      "_count": {
        "proposals": 3
      }
    }
  ]
}
```

---

### GET /api/vendors/:id

Get specific vendor with proposals.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "vendor_xyz789",
    "name": "Tech Solutions Inc.",
    "contactName": null,
    "email": "sales@techsolutions.com",
    "phone": "+1-555-123-4567",
    "address": "123 Tech Street, San Jose, CA 95110",
    "notes": null,
    "extras": null,
    "createdAt": "2024-01-10T09:00:00.000Z",
    "updatedAt": "2024-01-10T09:00:00.000Z",
    "proposals": [
      {
        "id": "prop_abc123",
        "rfpId": "clr123456789",
        "vendorId": "vendor_xyz789",
        "details": {
          "pricing": { "total": 23000 },
          "specifications": { "model": "Dell Latitude 5520" }
        },
        "score": 85,
        "completenessScore": 90,
        "status": "PENDING",
        "submittedAt": "2025-12-07T05:55:00.000Z",
        "createdAt": "2025-12-07T05:55:00.000Z",
        "updatedAt": "2025-12-07T05:55:00.000Z",
        "rfp": {
          "id": "clr123456789",
          "title": "Laptop Procurement",
          "status": "RECEIVED"
        }
      }
    ]
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Vendor not found"
}
```

---

### PUT /api/vendors/:id

Update vendor information.

**Request Body:**
```json
{
  "name": "Updated Vendor Name",
  "phone": "+1-555-999-8888"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "vendor_xyz789",
    "name": "Updated Vendor Name",
    "contactName": null,
    "email": "sales@techsolutions.com",
    "phone": "+1-555-999-8888",
    "address": "123 Tech Street, San Jose, CA 95110",
    "notes": null,
    "extras": null,
    "createdAt": "2024-01-10T09:00:00.000Z",
    "updatedAt": "2024-01-15T15:00:00.000Z"
  }
}
```

---

### DELETE /api/vendors/:id

Delete vendor (fails if vendor has proposals).

**Response (Success):**
```json
{
  "success": true,
  "message": "Vendor deleted successfully"
}
```

**Error Response (Vendor has proposals):**
```json
{
  "success": false,
  "error": "Cannot delete vendor with 3 existing proposals. Please delete the proposals first."
}
```

---

## Email Endpoints

### POST /api/email/send-rfp

Send RFP to selected vendors via email.

**Request Body:**
```json
{
  "rfpId": "clr123456789",
  "vendorIds": ["vendor_abc123", "vendor_def456"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "rfpId": "clr123456789",
    "sentCount": 2,
    "vendors": [
      {
        "vendorId": "vendor_abc123",
        "email": "sales@vendor1.com",
        "sentAt": "2024-01-15T13:00:00.000Z"
      },
      {
        "vendorId": "vendor_def456",
        "email": "contact@vendor2.com",
        "sentAt": "2024-01-15T13:00:01.000Z"
      }
    ]
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "rfpId and vendorIds (array) are required"
}
```

---

### POST /api/email/check-inbox

Check for new vendor responses (simulated for MVP).

**Response:**
```json
{
  "success": true,
  "data": {
    "newProposals": 2,
    "message": "Checked inbox for new responses"
  }
}
```

---

## Proposal Endpoints

### GET /api/proposals/rfp/:rfpId

Get all proposals for a specific RFP.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "prop_abc123",
      "rfpId": "clr123456789",
      "vendorId": "vendor_xyz789",
      "details": {
        "pricing": { "total": 140000 },
        "specifications": { "model": "Dell Latitude 5520" }
      },
      "score": 85,
      "completenessScore": 90,
      "status": "PENDING",
      "submittedAt": "2024-01-16T14:30:00.000Z",
      "vendor": {
        "name": "Tech Solutions Inc.",
        "email": "sales@techsolutions.com"
      }
    }
  ]
}
```

---

### GET /api/proposals/:id

Get specific proposal.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_abc123",
    "rfpId": "clr123456789",
    "vendorId": "vendor_xyz789",
    "details": {
      "pricing": { "total": 140000 },
      "specifications": { "model": "Dell Latitude 5520" }
    },
    "score": 85,
    "completenessScore": 90,
    "status": "PENDING",
    "submittedAt": "2024-01-16T14:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Proposal not found"
}
```

---

### PUT /api/proposals/:id

Update proposal.

**Request Body:**
```json
{
  "status": "ACCEPTED",
  "details": {
    "pricing": { "total": 145000 }
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_abc123",
    "status": "ACCEPTED",
    "updatedAt": "2024-01-16T16:00:00.000Z"
  }
}
```

---

### POST /api/proposals/simulate

Simulate vendor response (for testing/demo).

**Request Body:**
```json
{
  "rfpId": "clr123456789",
  "vendorId": "vendor_xyz789",
  "responseText": "We can provide 50 Dell Latitude 5520 laptops with 16GB RAM and 512GB SSD for $140,000 total. Delivery in 3 weeks."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "prop_new123",
    "rfpId": "clr123456789",
    "vendorId": "vendor_xyz789",
    "details": {
      "pricing": { "total": 140000 },
      "specifications": {
        "model": "Dell Latitude 5520",
        "memory": "16GB RAM",
        "storage": "512GB SSD"
      },
      "deliveryTime": "3 weeks"
    },
    "score": 85,
    "completenessScore": 88,
    "status": "PENDING",
    "submittedAt": "2024-01-16T16:00:00.000Z"
  },
  "message": "Vendor response processed successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "rfpId, vendorId, and responseText are required"
}
```

---

## Error Responses

All endpoints follow standard error formats. The exact format depends on where the error originated:

**Route-level errors** (validation, not found, etc.):
```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

**Server-level errors** (internal errors, external API failures, etc.):
```json
{
  "success": false,
  "error": {
    "message": "Internal server error details",
    "stack": "Error: ...\n    at ..."
  }
}
```

**Common Error Codes:**
- `400` - Bad Request (validation errors, missing required fields)
- `404` - Not Found (RFP, vendor, or proposal not found)
- `500` - Internal Server Error (database errors, AI service failures)

**Example Error Scenarios:**

Missing required fields:
```json
{
  "success": false,
  "error": "rfpId and vendorIds (array) are required"
}
```

Resource not found:
```json
{
  "success": false,
  "error": "RFP not found"
}
```

External API failure (Gemini AI):
```json
{
  "success": false,
  "error": {
    "message": "Resource has been exhausted (e.g. check quota)."
  }
}
```

Constraint violation:
```json
{
  "success": false,
  "error": "Cannot delete vendor with 3 existing proposals. Please delete the proposals first."
}
```

---

## RFP Endpoints

### GET /api/rfps
Retrieve all RFPs with optional filtering.

**Query Parameters**:
- `status` (optional): Filter by RFP status (`DRAFT`, `SENT`, `RECEIVED`, `EVALUATED`)
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Pagination offset (default: 0)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "rfp_clr123456789",
      "title": "Office Laptop Procurement",
      "description": "Procurement of 50 laptops for development team",
      "budget": 125000,
      "currency": "USD",
      "status": "DRAFT",
      "deadline": "2024-02-15T00:00:00Z",
      "requirements": {
        "quantity": 50,
        "specifications": {
          "memory": "16GB minimum",
          "storage": "512GB SSD",
          "processor": "Intel i7 or equivalent"
        }
      },
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z",
      "_count": {
        "proposals": 0,
        "vendorRfps": 0
      }
    }
  ]
}
```

**cURL Example**:
```bash
curl -X GET "http://localhost:5000/api/rfps?status=DRAFT&limit=10"
```

---

### GET /api/rfps/:id
Get specific RFP with full details including proposals and vendors.

**Parameters**:
- `id` (path): RFP ID

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "rfp_clr123456789",
    "title": "Office Laptop Procurement",
    "description": "Procurement of 50 laptops for development team",
    "budget": 125000,
    "currency": "USD",
    "status": "RECEIVED",
    "deadline": "2024-02-15T00:00:00Z",
    "requirements": {
      "quantity": 50,
      "specifications": {
        "memory": "16GB minimum",
        "storage": "512GB SSD"
      }
    },
    "proposals": [
      {
        "id": "prop_abc123",
        "vendorId": "vendor_xyz789",
        "details": {
          "quote": {
            "total": 120000,
            "unitPrice": 2400,
            "quantity": 50
          },
          "specifications": {
            "model": "Dell Latitude 5520",
            "memory": "16GB DDR4",
            "storage": "512GB NVMe SSD"
          },
          "deliveryTime": "2-3 weeks"
        },
        "score": 85,
        "completenessScore": 92,
        "submittedAt": "2024-01-16T14:30:00Z",
        "status": "SUBMITTED",
        "vendor": {
          "id": "vendor_xyz789",
          "name": "Tech Solutions Inc.",
          "email": "sales@techsolutions.com"
        }
      }
    ],
    "vendorRfps": [
      {
        "vendorId": "vendor_xyz789",
        "rfpId": "rfp_clr123456789",
        "sentAt": "2024-01-15T12:00:00Z",
        "responseDeadline": "2024-01-20T23:59:59Z"
      }
    ],
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-16T15:00:00Z"
  }
}
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/api/rfps/rfp_clr123456789
```

---

### POST /api/rfps/create
Create new RFP using natural language input (AI-powered parsing).

**Request Body**:
```json
{
  "naturalLanguageDescription": "I need to buy 20 laptops with 16GB RAM and 10 monitors for our development team. Budget is around $50,000. Need delivery within 2 weeks. Payment terms should be net 30 days."
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "rfp_new123456",
    "title": "Laptop and Monitor Procurement",
    "description": "Procurement of 20 laptops with 16GB RAM and 10 monitors for development team",
    "budget": 50000,
    "currency": "USD",
    "status": "DRAFT",
    "deadline": "2024-01-29T00:00:00Z",
    "requirements": {
      "laptops": {
        "quantity": 20,
        "memory": "16GB RAM minimum"
      },
      "monitors": {
        "quantity": 10
      },
      "paymentTerms": "Net 30",
      "deliveryWindow": "2 weeks"
    },
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  },
  "message": "RFP created successfully using AI parsing"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/rfps/create \
  -H "Content-Type: application/json" \
  -d '{
    "naturalLanguageDescription": "I need to buy 20 laptops with 16GB RAM and 10 monitors for our development team. Budget is around $50,000. Need delivery within 2 weeks."
  }'
```

---

### PUT /api/rfps/:id
Update existing RFP.

**Parameters**:
- `id` (path): RFP ID

**Request Body**:
```json
{
  "title": "Updated Laptop Procurement",
  "description": "Updated description",
  "budget": 130000,
  "deadline": "2024-02-20T00:00:00Z"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "rfp_clr123456789",
    "title": "Updated Laptop Procurement",
    "description": "Updated description",
    "budget": 130000,
    "currency": "USD",
    "status": "DRAFT",
    "updatedAt": "2024-01-15T12:00:00Z"
  }
}
```

**cURL Example**:
```bash
curl -X PUT http://localhost:5000/api/rfps/rfp_clr123456789 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Laptop Procurement",
    "budget": 130000
  }'
```

---

### DELETE /api/rfps/:id
Delete RFP and all associated proposals.

**Parameters**:
- `id` (path): RFP ID

**Response**:
```json
{
  "success": true,
  "message": "RFP deleted successfully"
}
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/api/rfps/rfp_clr123456789
```

---

### POST /api/rfps/:id/send
Send RFP to selected vendors via email.

**Parameters**:
- `id` (path): RFP ID

**Request Body**:
```json
{
  "vendorIds": [
    "vendor_abc123",
    "vendor_def456",
    "vendor_ghi789"
  ],
  "customMessage": "Please review this RFP and submit your best proposal by the deadline."
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "rfpId": "rfp_clr123456789",
    "emailsSent": 3,
    "vendors": [
      {
        "vendorId": "vendor_abc123",
        "email": "sales@vendor1.com",
        "sentAt": "2024-01-15T13:00:00Z"
      },
      {
        "vendorId": "vendor_def456", 
        "email": "contact@vendor2.com",
        "sentAt": "2024-01-15T13:00:01Z"
      },
      {
        "vendorId": "vendor_ghi789",
        "email": "info@vendor3.com", 
        "sentAt": "2024-01-15T13:00:02Z"
      }
    ]
  },
  "message": "RFP sent to 3 vendors successfully"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/rfps/rfp_clr123456789/send \
  -H "Content-Type: application/json" \
  -d '{
    "vendorIds": ["vendor_abc123", "vendor_def456"],
    "customMessage": "Please submit your proposal by the deadline."
  }'
```
---

