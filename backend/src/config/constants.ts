/**
 * Application Configuration Constants
 * Centralized configuration to avoid magic numbers and hardcoded values
 */

export const CONFIG = {
  // Email Configuration
  EMAIL: {
    DEFAULT_FROM: 'noreply@yourdomain.com',
    TEST_EMAIL: 'shubhamb.dev@gmail.com',
    TEMPLATES: {
      RFP_REQUEST: 'rfp-request',
      PROPOSAL_RECEIVED: 'proposal-received',
      RFP_AWARDED: 'rfp-awarded',
      RFP_CLOSED: 'rfp-closed',
    },
  },

  // AI Configuration
  AI: {
    MODELS: {
      RFP_PARSING: 'gemini-2.0-flash-lite',
      PROPOSAL_PARSING: 'gemini-2.0-flash-lite',
      COMPARISON: 'gemini-2.0-flash-lite',
    },
    MAX_RETRIES: 3,
    TIMEOUT_MS: 30000,
  },

  // Scoring Thresholds
  SCORING: {
    MIN_COMPLETENESS: 0.0,
    MAX_COMPLETENESS: 1.0,
    MIN_AI_SCORE: 0.0,
    MAX_AI_SCORE: 100.0,
    WEIGHTS: {
      PRICE: 0.35,
      DELIVERY: 0.25,
      QUALITY: 0.25,
      TERMS: 0.15,
    },
  },

  // Validation Rules
  VALIDATION: {
    RFP: {
      MIN_DESCRIPTION_LENGTH: 20,
      MAX_DESCRIPTION_LENGTH: 10000,
      MIN_BUDGET: 0,
      MAX_BUDGET: 999999999,
      MIN_DELIVERY_DAYS: 1,
      MAX_DELIVERY_DAYS: 3650,
    },
    PROPOSAL: {
      MIN_PRICE: 0,
      MAX_PRICE: 999999999,
    },
  },

  // Database Configuration
  DATABASE: {
    QUERY_TIMEOUT_MS: 10000,
    CONNECTION_POOL: {
      MIN: 2,
      MAX: 10,
    },
  },

  // Cache Configuration
  CACHE: {
    COMPARISON_TTL_HOURS: 24,
    TEMPLATE_CACHE_ENABLED: true,
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
  },

  // Feature Flags
  FEATURES: {
    EMAIL_TEST_MODE: process.env.RESEND_TEST_MODE === 'true',
    AI_CACHING: true,
    PROPOSAL_AUTO_SCORING: true,
  },
} as const;

/**
 * Environment-specific configuration
 */
export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  
  // Database
  DATABASE_URL: process.env.DATABASE_URL,
  POSTGRES_USER: process.env.POSTGRES_USER,
  POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,
  POSTGRES_DB: process.env.POSTGRES_DB,
  
  // AI
  GOOGLE_GEMINI_API_KEY: process.env.GOOGLE_GEMINI_API_KEY,
  
  // Email
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || CONFIG.EMAIL.DEFAULT_FROM,
  RESEND_REPLY_TO: process.env.RESEND_REPLY_TO,
  RESEND_TEST_MODE: process.env.RESEND_TEST_MODE === 'true',
  RESEND_TEST_EMAIL: process.env.RESEND_TEST_EMAIL || CONFIG.EMAIL.TEST_EMAIL,
  
  // URLs
  BACKEND_URL: process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5000}`,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  
  // Helper methods
  isDevelopment: () => ENV.NODE_ENV === 'development',
  isProduction: () => ENV.NODE_ENV === 'production',
  isTest: () => ENV.NODE_ENV === 'test',
} as const;

/**
 * Validate required environment variables
 */
export function validateEnvironment(): void {
  const required = [
    'GOOGLE_GEMINI_API_KEY',
    'RESEND_API_KEY',
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please check your .env file.'
    );
  }
}
