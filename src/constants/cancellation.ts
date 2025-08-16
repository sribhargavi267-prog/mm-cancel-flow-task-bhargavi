import { CancellationReason, DownsellOffer } from "@/types/cancellation";

// Mock user data for development
export const MOCK_USER_ID = "550e8400-e29b-41d4-a716-446655440002";

// Cancellation reasons
export const CANCELLATION_REASONS: CancellationReason[] = [
  {
    id: "expensive",
    label: "It's too expensive",
  },
  {
    id: "not_using",
    label: "I don't use it enough",
  },
  {
    id: "moving_service",
    label: "I'm moving to another service",
  },
  {
    id: "no_value",
    label: "I'm not getting enough value",
  },
  {
    id: "other",
    label: "Other",
    placeholder: "Please tell us more...",
  },
];

// Downsell offer configuration
export const DOWSELL_OFFER: DownsellOffer = {
  id: "10_off",
  title: "Get $10 off your subscription",
  description: "Save $10 on your monthly subscription",
  originalPrice: "$25",
  discountedPrice: "$15",
  savings: "$10",
};

// API endpoints
export const API_ENDPOINTS = {
  CANCEL_START: "/api/cancel/start",
  CANCEL_FINALIZE: "/api/cancel/finalize",
} as const;

// Error messages
export const ERROR_MESSAGES = {
  USER_ID_REQUIRED: "User ID is required",
  ACTIVE_SUBSCRIPTION_NOT_FOUND: "Active subscription not found",
  CANCELLATION_RECORD_NOT_FOUND: "Cancellation record not found",
  DATABASE_ERROR: "Database error",
  INTERNAL_SERVER_ERROR: "Internal Server Error",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  CANCELLATION_SUCCESS: "Your subscription has been cancelled.",
  OFFER_APPLIED: "Great! Your offer has been applied.",
  SUBSCRIPTION_KEPT: "Great! Your subscription is still active.",
} as const;

// UI constants
export const UI_CONSTANTS = {
  LOADING_DELAY: 1000,
  ANIMATION_DURATION: 200,
  MAX_OTHER_REASON_LENGTH: 500,
} as const;

