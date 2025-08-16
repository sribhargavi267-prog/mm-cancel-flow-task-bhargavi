// Cancellation flow types and interfaces

export interface CancellationFormData {
  reason: string;
  otherReason: string;
  selectedOffer: string | null;
  hasFoundJob: boolean | null;
  jobDetails?: JobDetails;
  visaDetails?: VisaDetails;
  feedback?: string;
  [key: string]: unknown;
}

export interface JobDetails {
  foundWithMigrateMate: boolean | null;
  rolesApplied: string;
  companiesEmailed: string;
  interviews: string;
}

export interface VisaDetails {
  hasLawyer: boolean | null;
  visaType: string;
}

export interface CancellationRecord {
  id: string;
  user_id: string;
  subscription_id: string;
  downsell_variant: "A" | "B";
  reason?: string;
  accepted_downsell: boolean;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  monthly_price: number;
  status: "active" | "pending_cancellation" | "cancelled";
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface DownsellOffer {
  id: string;
  title: string;
  description: string;
  originalPrice: string;
  discountedPrice: string;
  savings: string;
}

export type CancellationStep =
  | "loading"
  | "initial"
  | "job_found_survey"
  | "job_found_feedback"
  | "job_found_visa"
  | "job_found_cancellation_reason"
  | "still_looking_retention"
  | "still_looking_survey"
  | "still_looking_reason"
  | "confirmation"
  | "success"
  | "error"
  | "subscription_kept"
  | "offer_claimed";

export type ABVariant = "A" | "B";

export interface CancellationReason {
  id: string;
  label: string;
  placeholder?: string;
}

export interface APIResponse<T = unknown> {
  success?: boolean;
  error?: string;
  data?: T;
  variant?: ABVariant;
}
