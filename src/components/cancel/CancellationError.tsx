import React from "react";

interface CancellationErrorProps {
  onNext: () => void;
}

const CancellationError: React.FC<CancellationErrorProps> = ({ onNext }) => {
  return (
    <div className="max-w-md text-center">
      <div className="mb-8">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          There was a problem cancelling your subscription.
        </h1>
      </div>

      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 mb-10">
        <p className="text-red-700 mb-3 text-lg">
          We encountered an unexpected error while processing your cancellation
          request.
        </p>
        <p className="text-red-600 text-lg">
          Please try again later or contact our support team for assistance.
        </p>
      </div>

      <div className="space-y-4">
        <button
          onClick={onNext}
          className="w-full py-4 px-8 bg-red-500 text-white font-semibold text-lg rounded-xl hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Try Again
        </button>

        <button
          onClick={() =>
            window.open("mailto:support@migratemate.com", "_blank")
          }
          className="w-full py-4 px-8 bg-purple-600 text-white font-semibold text-lg rounded-xl hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default CancellationError;
