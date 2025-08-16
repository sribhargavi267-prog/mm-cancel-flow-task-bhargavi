import { API_ENDPOINTS, ERROR_MESSAGES } from "@/constants/cancellation";
import {
  CancellationFormData,
  ABVariant,
  APIResponse,
} from "@/types/cancellation";

export class CancellationService {
  /**
   * Initialize A/B test and get variant assignment
   */
  static async initializeABTest(userId: string): Promise<ABVariant> {
    try {
      const response = await fetch(API_ENDPOINTS.CANCEL_START, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        );
      }

      const data: APIResponse<{ variant: ABVariant }> = await response.json();
      return data.variant!;
    } catch (error) {
      console.error("Error initializing A/B test:", error);
      throw error;
    }
  }

  /**
   * Finalize cancellation and persist data
   */
  static async finalizeCancellation(
    userId: string,
    formData: CancellationFormData
  ): Promise<boolean> {
    try {
      const response = await fetch(API_ENDPOINTS.CANCEL_FINALIZE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          reason: formData.reason,
          acceptedDownsell: formData.selectedOffer !== null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        );
      }

      const data: APIResponse = await response.json();
      return data.success || false;
    } catch (error) {
      console.error("Error finalizing cancellation:", error);
      throw error;
    }
  }

  /**
   * Validate cancellation form data
   */
  static validateFormData(formData: CancellationFormData): string | null {
    // For the initial step, we only need to know if they found a job
    if (formData.hasFoundJob === null) {
      return "Please select whether you have found a job";
    }

    // For job found path, validate job details
    if (formData.hasFoundJob && formData.jobDetails) {
      const {
        foundWithMigrateMate,
        rolesApplied,
        companiesEmailed,
        interviews,
      } = formData.jobDetails;

      if (foundWithMigrateMate === null) {
        return "Please select whether you found the job with MigrateMate";
      }

      if (!rolesApplied || !companiesEmailed || !interviews) {
        return "Please complete all job details questions";
      }
    }

    // For reason selection, validate feedback for job found path
    if (
      formData.hasFoundJob &&
      formData.reason &&
      formData.reason !== "expensive"
    ) {
      if (!formData.feedback || formData.feedback.length < 25) {
        return "Please provide at least 25 characters of feedback";
      }
    }

    return null;
  }

  /**
   * Get offer details by offer ID
   */
  static getOfferDetails(offerId: string) {
    switch (offerId) {
      case "10_off":
        return {
          title: "$10 off your subscription",
          description:
            "Your discount has been applied to your next billing cycle.",
          savings: "$10.00",
          newPrice: "$15/month",
        };
      default:
        return {
          title: "Special offer applied",
          description: "Your discount has been successfully applied.",
          savings: "$0.00",
          newPrice: "$25/month",
        };
    }
  }
}
