import React from "react";

interface StillLookingRetentionProps {
  onAccept: () => void;
  onDecline: () => void;
}

const StillLookingRetention: React.FC<StillLookingRetentionProps> = ({
  onAccept,
  onDecline,
}) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Here&apos;s 50% off until you find a job
      </h1>
      <p className="text-gray-600 mt-2">
        We&apos;ve been there and we&apos;re here to help you.
      </p>

      <div className="mt-8 p-6 bg-purple-50 border border-purple-200 rounded-lg text-center">
        <h2 className="text-2xl font-bold text-purple-800">
          Here&apos;s 50% off until you find a job.
        </h2>
        <p className="text-4xl font-bold text-purple-600 mt-2">
          $12.50
          <span className="text-lg font-medium text-gray-500">/month</span>{" "}
          <s className="text-xl text-gray-400">$25/month</s>
        </p>
        <button
          onClick={onAccept}
          className="mt-4 w-full py-3 px-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors"
        >
          Get 50% off
        </button>
        <p className="text-xs text-gray-500 mt-2">
          You won&apos;t be charged until your next billing date.
        </p>
      </div>

      <div className="mt-4">
        <button
          onClick={onDecline}
          className="w-full py-3 px-4 text-center text-gray-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          No thanks, continue with cancellation
        </button>
      </div>
    </div>
  );
};

export default StillLookingRetention;

