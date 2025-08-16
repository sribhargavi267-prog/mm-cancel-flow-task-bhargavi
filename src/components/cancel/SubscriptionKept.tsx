import React from "react";

interface SubscriptionKeptProps {
  onNext: () => void;
}

const SubscriptionKept: React.FC<SubscriptionKeptProps> = ({ onNext }) => {
  return (
    <div className="max-w-md text-center">
      <div className="mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Great! Your subscription is still active.
        </h1>
      </div>

      <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 mb-10">
        <p className="text-green-700 mb-3 text-lg">
          You&apos;ll continue to have access to all premium features and
          benefits.
        </p>
        <p className="text-green-600 text-lg">
          Thank you for staying with us! We&apos;re here to help you succeed.
        </p>
      </div>

      <button
        onClick={onNext}
        className="w-full py-4 px-8 bg-green-500 text-white font-semibold text-lg rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        Go to Dashboard
      </button>
    </div>
  );
};

export default SubscriptionKept;
