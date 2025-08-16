import React from "react";

interface CancellationConfirmationProps {
  onNext: () => void;
  onKeepSubscription: () => void;
}

const CancellationConfirmation: React.FC<CancellationConfirmationProps> = ({
  onNext,
  onKeepSubscription,
}) => {
  return (
    <div className="max-w-md">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Are you sure you want to cancel?
      </h1>

      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 mb-10">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-red-800 mb-4">
              What you&apos;ll lose:
            </h3>
            <ul className="text-red-700 space-y-2 text-lg">
              <li>• Access to all premium features</li>
              <li>• Priority customer support</li>
              <li>• Advanced job search tools</li>
              <li>• Visa application assistance</li>
              <li>• Resume optimization tools</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={onNext}
          className="w-full py-4 px-8 bg-green-500 text-white font-semibold text-lg rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Yes, cancel my subscription
        </button>

        <button
          onClick={onKeepSubscription}
          className="w-full py-4 px-8 bg-purple-600 text-white font-semibold text-lg rounded-xl hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          No, keep my subscription
        </button>
      </div>
    </div>
  );
};

export default CancellationConfirmation;
