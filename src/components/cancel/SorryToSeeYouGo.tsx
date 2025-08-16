import React from "react";

interface SorryToSeeYouGoProps {
  onNext: () => void;
}

const SorryToSeeYouGo: React.FC<SorryToSeeYouGoProps> = ({ onNext }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Sorry to see you go, mate.
      </h1>
      <p className="text-gray-600 mt-4">
        Thanks for being with us, and you&apos;re always welcome back.
      </p>
      <p className="text-gray-600 mt-4">
        Your subscription is set to end on XX date. You&apos;ll still have full
        access until then. No further charges after that.
      </p>
      <p className="text-gray-600 mt-4">
        Changed your mind? You can reactivate anytime before your end date.
      </p>

      <div className="mt-8">
        <button
          onClick={onNext}
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
        >
          Back to Jobs
        </button>
      </div>
    </div>
  );
};

export default SorryToSeeYouGo;
