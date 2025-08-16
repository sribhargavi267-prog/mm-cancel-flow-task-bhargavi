import React from "react";
import { CancellationStep } from "@/types/cancellation";

interface StatusBarProps {
  currentStep: CancellationStep;
}

const StatusBar: React.FC<StatusBarProps> = ({ currentStep }) => {
  const progressSteps: CancellationStep[] = [
    "initial",
    "job_found_survey", // Represents the various survey/reason steps
    "confirmation",
    "success", // Represents all terminal states
  ];

  const getProgressIndex = (step: CancellationStep): number => {
    switch (step) {
      case "initial":
        return 0;
      case "job_found_survey":
      case "job_found_feedback":
      case "job_found_visa":
      case "job_found_cancellation_reason":
      case "still_looking_retention":
      case "still_looking_survey":
      case "still_looking_reason":
        return 1;
      case "confirmation":
        return 2;
      case "success":
      case "error":
      case "subscription_kept":
      case "offer_claimed":
        return 3;
      default:
        return -1; // Should not happen with proper step management
    }
  };

  const currentProgressIndex = getProgressIndex(currentStep);

  return (
    <div className="flex items-center space-x-1">
      {progressSteps.map((step, index) => {
        const barClassName = `w-4 h-2 rounded-sm ${index <= currentProgressIndex ? "bg-green-500" : "bg-gray-300"}`;
        return (
          <div
            key={step}
            className={barClassName}
          ></div>
        );
      })}
    </div>
  );
};

export default StatusBar;