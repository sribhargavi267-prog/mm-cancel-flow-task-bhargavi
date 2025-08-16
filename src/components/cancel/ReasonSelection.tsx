import React, { useState } from "react";
import { CANCELLATION_REASONS } from "@/constants/cancellation";
import { CancellationFormData } from "@/types/cancellation";

interface ReasonSelectionProps {
  onNext: (data: { reason: string; otherReason?: string }) => void;
  formData: CancellationFormData;
}

const ReasonSelection: React.FC<ReasonSelectionProps> = ({
  onNext,
  formData,
}) => {
  const [reason, setReason] = useState(formData.reason);
  const [otherReason, setOtherReason] = useState(formData.otherReason);

  const handleContinue = () => {
    if (reason) {
      onNext({
        reason,
        otherReason: reason === "other" ? otherReason : undefined,
      });
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Why are you cancelling?
      </h1>

      <div className="space-y-6 mb-10">
        {CANCELLATION_REASONS.map((reasonOption) => (
          <label
            key={reasonOption.id}
            className="flex items-start space-x-4 cursor-pointer group"
          >
            <input
              type="radio"
              name="reason"
              value={reasonOption.id}
              checked={reason === reasonOption.id}
              onChange={(e) => setReason(e.target.value)}
              className="w-5 h-5 text-purple-600 bg-gray-100 border-gray-300 focus:ring-purple-500 focus:ring-2 mt-1 flex-shrink-0"
            />
            <span className="text-lg text-gray-700 group-hover:text-gray-900 transition-colors">
              {reasonOption.label}
            </span>
          </label>
        ))}
      </div>

      {reason === "other" && (
        <div className="mb-10">
          <textarea
            value={otherReason}
            onChange={(e) => setOtherReason(e.target.value)}
            placeholder={
              CANCELLATION_REASONS.find((r) => r.id === "other")?.placeholder
            }
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-lg"
            rows={4}
          />
        </div>
      )}

      <button
        onClick={handleContinue}
        disabled={!reason || (reason === "other" && !otherReason?.trim())}
        className="w-full py-4 px-8 bg-purple-600 text-white font-semibold text-lg rounded-xl hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        Continue
      </button>
    </div>
  );
};

export default ReasonSelection;
