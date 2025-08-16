import React from "react";

interface DownsellAcceptedProps {
  onNext: () => void;
}

const DownsellAccepted: React.FC<DownsellAcceptedProps> = ({ onNext }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Great choice, mate!</h1>
      <p className="text-gray-600 mt-4">
        You&apos;re still on the path to your dream role.{" "}
        <span className="text-purple-600 font-semibold">
          Let&apos;s make it happen together!
        </span>
      </p>
      <p className="text-gray-600 mt-4">
        You&apos;ve got XX days left on your current plan. Starting from XX
        date, your monthly payment will be $12.50.
      </p>
      <p className="text-gray-600 mt-4">You can cancel anytime before then.</p>

      <div className="mt-8">
        <button
          onClick={onNext}
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
        >
          Land your dream role
        </button>
      </div>
    </div>
  );
};

export default DownsellAccepted;
