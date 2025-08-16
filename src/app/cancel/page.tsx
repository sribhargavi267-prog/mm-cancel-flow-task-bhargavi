"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

import { CancellationService } from "@/services/cancellationService";
import { MOCK_USER_ID } from "@/constants/cancellation";
import {
  CancellationFormData,
  CancellationStep,
  ABVariant,
} from "@/types/cancellation";

import InitialStep from "../../components/cancel/InitialStep";
import StatusBar from "../../components/cancel/StatusBar";
import JobDetailsStep from "../../components/cancel/JobDetailsStep";
import JobFoundFeedback from "../../components/cancel/JobFoundFeedback";
import JobFoundReason from "../../components/cancel/JobFoundReason";
import JobFoundReasonNoMigrateMate from "../../components/cancel/JobFoundReasonNoMigrateMate";
import FoundJobWithMigrateMate from "../../components/cancel/FoundJobWithMigrateMate";
import FoundJobWithoutMigrateMate from "../../components/cancel/FoundJobWithoutMigrateMate";
import StillLookingRetention from "../../components/cancel/StillLookingRetention";
import UsageSurvey from "../../components/cancel/UsageSurvey";
import StillLookingReason from "../../components/cancel/StillLookingReason";
import CancellationConfirmation from "../../components/cancel/CancellationConfirmation";
import CancellationSuccess from "../../components/cancel/CancellationSuccess";
import CancellationError from "../../components/cancel/CancellationError";
import SubscriptionKept from "../../components/cancel/SubscriptionKept";
import OfferClaimed from "../../components/cancel/OfferClaimed";

export default function CancelPage() {
  const [step, setStep] = useState<CancellationStep>("loading");
  const [previousSteps, setPreviousSteps] = useState<CancellationStep[]>([]);
  
  const [formData, setFormData] = useState<CancellationFormData>({
    reason: "",
    otherReason: "",
    selectedOffer: null,
    hasFoundJob: null,
  });

  // TODO: For production, this date should be fetched from a real API or state management.
  const mockCancellationEndDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // Initialize A/B test on component mount
  useEffect(() => {
    initializeABTest();
  }, []);

  const initializeABTest = async () => {
    try {
      const variant = await CancellationService.initializeABTest(MOCK_USER_ID);
      setAbVariant(variant);
      setStep("initial");
    } catch (error) {
      console.error("Failed to initialize A/B test:", error);
      setStep("initial"); // Fallback
    }
  };

  const handleNext = async (data: Partial<CancellationFormData> = {}) => {
    setPreviousSteps((prev) => [...prev, step]); // Save current step before moving forward
    const newFormData = { ...formData, ...data };
    setFormData(newFormData);

    // Validate form data
    const validationError = CancellationService.validateFormData(newFormData);
    if (validationError) {
      console.error("Validation error:", validationError);
      return;
    }

    switch (step) {
      case "initial":
        // User has chosen whether they found a job or not
        if (newFormData.hasFoundJob) {
          setStep("job_found_survey");
        } else {
          setStep("still_looking_retention");
        }
        break;

      case "job_found_survey":
        // Job details survey completed - always go to feedback first
        setStep("job_found_feedback");
        break;

      case "job_found_feedback":
        // Feedback completed - go to cancellation reasons if found with MigrateMate, else go to visa questions
        if (newFormData.jobDetails?.foundWithMigrateMate) {
          setStep("job_found_cancellation_reason");
        } else {
          setStep("job_found_visa");
        }
        break;

      case "job_found_visa":
        // Visa details completed
        setStep("confirmation");
        break;

      case "job_found_cancellation_reason":
        // Cancellation reason completed
        setStep("confirmation");
        break;

      case "still_looking_retention":
        // User accepted retention offer
        setStep("subscription_kept");
        break;

      case "still_looking_survey":
        // Usage survey completed
        setStep("still_looking_reason");
        break;

      case "still_looking_reason":
        // Reason selection completed
        setStep("confirmation");
        break;

      case "confirmation":
        // Finalize cancellation in database
        await finalizeCancellation(newFormData);
        break;

      case "success":
      case "error":
      case "offer_claimed":
      case "subscription_kept":
        // Reset or redirect
        setStep("initial");
        break;

      default:
        setStep("initial");
    }
  };

  // Wrapper functions for specific component data types
  const handleInitialStep = (hasFoundJob: boolean) => {
    handleNext({ hasFoundJob });
  };

  const handleJobDetails = (jobDetails: JobDetails) => {
    handleNext({ jobDetails });
  };

  const handleFeedback = (feedback: string) => {
    handleNext({ feedback });
  };

  const handleReason = (reason: string, feedback: string) => {
    handleNext({ reason, feedback });
  };

  const handleVisaDetails = (visaDetails: VisaDetails) => {
    if (visaDetails.hasLawyer) {
      handleNext({
        visaDetails,
        jobDetails: { ...formData.jobDetails, foundWithMigrateMate: true },
      });
    } else {
      handleNext({
        visaDetails,
        jobDetails: { ...formData.jobDetails, foundWithMigrateMate: false },
      });
    }
  };

  const handleUsageSurvey = (answers: JobDetails) => {
    handleNext({ jobDetails: answers });
  };

  const finalizeCancellation = async (data: CancellationFormData) => {
    try {
      const success = await CancellationService.finalizeCancellation(
        MOCK_USER_ID,
        data
      );
      setStep(success ? "success" : "error");
    } catch (error) {
      console.error("Error finalizing cancellation:", error);
      setStep("error");
    }
  };

  const handleKeepSubscription = () => {
    setStep("subscription_kept");
  };

  const handleDeclineRetention = () => {
    setStep("still_looking_survey");
  };

  const handleDownsell = () => {
    setStep("offer_claimed");
  };

  const handleBack = () => {
    if (previousSteps.length > 0) {
      const lastStep = previousSteps[previousSteps.length - 1];
      setStep(lastStep);
      setPreviousSteps((prev) => prev.slice(0, prev.length - 1)); // Remove last step from history
    } else {
      // Handle case where there's no previous step (e.g., go to a default page or close modal)
      console.log("No previous step to go back to.");
    }
  };

  const renderContent = () => {
    if (step === "loading") {
      return (
        <div className="max-w-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      );
    }

    switch (step) {
      case "initial":
        return <InitialStep onNext={handleInitialStep} />;

      case "job_found_survey":
        return <JobDetailsStep onNext={handleJobDetails} />;

      case "job_found_feedback":
        return <JobFoundFeedback onNext={handleFeedback} />;

      case "job_found_visa":
        // This step is only for "No" path (found job WITHOUT MigrateMate)
        return <FoundJobWithoutMigrateMate onNext={handleVisaDetails} />;

      case "job_found_cancellation_reason":
        // Use different component based on whether they found job with MigrateMate
        return formData.jobDetails?.foundWithMigrateMate ? (
          <JobFoundReason onNext={handleReason} onDownsell={handleDownsell} />
        ) : (
          <JobFoundReasonNoMigrateMate
            onNext={handleReason}
            onDownsell={handleDownsell}
          />
        );

      case "still_looking_retention":
        return (
          <StillLookingRetention
            onAccept={handleKeepSubscription}
            onDecline={handleDeclineRetention}
          />
        );

      case "still_looking_survey":
        return <UsageSurvey onNext={handleUsageSurvey} />;

      case "still_looking_reason":
        return (
          <StillLookingReason
            onNext={handleReason}
            onDownsell={handleDownsell}
          />
        );

      case "confirmation":
        return (
          <CancellationConfirmation
            onNext={handleNext}
            onKeepSubscription={handleKeepSubscription}
          />
        );

      case "success":
        return (
          <CancellationSuccess
            onNext={handleNext}
            hasFoundJob={formData.hasFoundJob || false}
            foundWithMigrateMate={
              formData.jobDetails?.foundWithMigrateMate || false
            }
            cancellationEndDate={mockCancellationEndDate}
          />
        );

      case "error":
        return <CancellationError onNext={handleNext} />;

      case "subscription_kept":
        return <SubscriptionKept onNext={handleNext} />;

      case "offer_claimed":
        return <OfferClaimed onNext={handleNext} formData={formData} />;

      default:
        return <InitialStep onNext={handleInitialStep} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* New Top Bar */}
        <div className="flex items-center justify-between p-8 lg:p-16 pb-4 border-b border-gray-200">
            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2"
              disabled={step === "initial" || step === "loading"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-gray-700">
                {step === "success" || step === "error" || step === "subscription_kept" || step === "offer_claimed" ? "Subscription Cancelled" : "Subscription Cancellation"}
              </span>
              {step !== "initial" && <StatusBar currentStep={step} />}
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

        {/* Main Content Area (Left Panel + Right Image Panel) */}
        <div className="flex flex-1">
          <div className="w-full p-8 lg:p-16 flex flex-col lg:flex-row items-center lg:items-start">
            <div className="w-full lg:w-3/4">
              
              {renderContent()}
            </div>
            <div className="w-full lg:w-1/2 relative h-96 mt-8 lg:mt-0 lg:ml-8">
              <Image
                src="/images/city-skyline.jpg"
                alt="City skyline with Tokyo Tower"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
