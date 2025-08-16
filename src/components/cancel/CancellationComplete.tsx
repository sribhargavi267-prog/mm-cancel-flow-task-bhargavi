import React from "react";

interface CancellationCompleteProps {
  onNext: () => void;
}

const CancellationComplete: React.FC<CancellationCompleteProps> = ({
  onNext,
}) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        All done, your cancellation&apos;s been processed.
      </h1>
      <p className="text-gray-600 mt-4">
        We&apos;re stoked to hear you&apos;ve landed a job and sorted your visa.
        Big congrats from the team. 🙌
      </p>

      <div className="mt-8">
        <button
          onClick={onNext}
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
        >
          Finish
        </button>
      </div>
    </div>
  );
};

export default CancellationComplete;
