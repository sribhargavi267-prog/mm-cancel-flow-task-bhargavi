import React, { useState } from "react";

interface JobFoundFeedbackProps {
  onNext: (feedback: string) => void;
}

const JobFoundFeedback: React.FC<JobFoundFeedbackProps> = ({ onNext }) => {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (feedback.length >= 25) {
      onNext(feedback);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        What&apos;s one thing you wish we could&apos;ve helped you with?
      </h1>

      <div className="mt-8">
        <label
          htmlFor="feedback"
          className="block text-sm font-medium text-gray-700"
        >
          Your feedback helps us improve
        </label>
        <textarea
          id="feedback"
          name="feedback"
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-3"
          placeholder="Tell us what we could have done better..."
        />
        <p className="text-xs text-gray-500 mt-2 text-right">
          Min 25 characters ({feedback.length}/25)
        </p>
      </div>

      <div className="mt-8">
        <button
          onClick={handleSubmit}
          disabled={feedback.length < 25}
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default JobFoundFeedback;

