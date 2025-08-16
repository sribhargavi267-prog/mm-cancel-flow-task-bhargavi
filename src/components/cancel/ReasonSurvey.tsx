import React, { useState } from "react";

interface ReasonSurveyProps {
  onNext: (reason: string, feedback: string) => void;
  onDownsell: () => void;
}

const reasons = [
  {
    id: "expensive",
    label: "Too expensive",
    placeholder: "What would be the maximum you would be willing to pay?",
  },
  {
    id: "unhelpful",
    label: "Platform not helpful",
    placeholder: "What can we change to make the platform more helpful?",
  },
  {
    id: "no_jobs",
    label: "Not enough relevant jobs",
    placeholder: "In which way can we make the jobs more relevant?",
  },
  {
    id: "no_move",
    label: "Decided not to move",
    placeholder: "What changed for you to decide to not move?",
  },
  {
    id: "other",
    label: "Other",
    placeholder: "What would have helped you the most?",
  },
];

const ReasonSurvey: React.FC<ReasonSurveyProps> = ({ onNext, onDownsell }) => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  const handleNext = () => {
    if (selectedReason) {
      onNext(selectedReason, feedback);
    }
  };

  const selectedReasonData = reasons.find((r) => r.id === selectedReason);
  const isFeedbackRequired =
    selectedReasonData && selectedReasonData.id !== "expensive";
  const isSubmitDisabled =
    !selectedReason || (isFeedbackRequired && feedback.length < 25);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        What&apos;s the main reason for cancelling?
      </h1>
      <p className="text-gray-600 mt-2">
        Please take a minute to let us know why:
      </p>
      <p className="text-red-500 text-sm mt-2">
        To help us understand your experience, please select a reason for
        cancelling*
      </p>

      <div className="mt-8 space-y-4">
        {reasons.map((reason) => (
          <label
            key={reason.id}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
              selectedReason === reason.id
                ? "border-purple-500 bg-purple-50"
                : "border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="reason"
              value={reason.id}
              checked={selectedReason === reason.id}
              onChange={() => setSelectedReason(reason.id)}
              className="h-4 w-4 text-purple-600 border-gray-300 focus:ring-purple-500"
            />
            <span className="ml-3 text-gray-900">{reason.label}</span>
          </label>
        ))}
      </div>

      {selectedReasonData && (
        <div className="mt-6">
          <label
            htmlFor="feedback"
            className="block text-sm font-medium text-gray-700"
          >
            {selectedReasonData.placeholder}
          </label>
          <textarea
            id="feedback"
            name="feedback"
            rows={3}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            placeholder="Enter your feedback here..."
          />
          {isFeedbackRequired && (
            <p className="text-xs text-gray-500 mt-2 text-right">
              Min 25 characters ({feedback.length}/25)
            </p>
          )}
        </div>
      )}

      <div className="mt-8 space-y-4">
        <button
          onClick={onDownsell}
          className="w-full py-3 px-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors"
        >
          Get 50% off | $12.50 <s className="text-green-200">$25</s>
        </button>
        <button
          onClick={handleNext}
          disabled={isSubmitDisabled}
          className="w-full py-3 px-4 font-semibold rounded-lg transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed enabled:bg-red-500 enabled:text-white"
        >
          Complete cancellation
        </button>
      </div>
    </div>
  );
};

export default ReasonSurvey;
