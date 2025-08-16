import React from "react";
import { CancellationService } from "@/services/cancellationService";
import { CancellationFormData } from "@/types/cancellation";

interface OfferClaimedProps {
  onNext: () => void;
  formData: CancellationFormData;
}

const OfferClaimed: React.FC<OfferClaimedProps> = ({ onNext, formData }) => {
  const offerDetails = formData.selectedOffer
    ? CancellationService.getOfferDetails(formData.selectedOffer)
    : null;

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
          Great! Your offer has been applied.
        </h1>
      </div>

      {offerDetails && (
        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-semibold text-green-800 mb-4">
            {offerDetails.title}
          </h3>
          <p className="text-green-700 mb-6 text-lg">
            {offerDetails.description}
          </p>
          <div className="bg-white rounded-xl p-6 border-2 border-green-300">
            <p className="text-green-600 mb-2 text-lg">New monthly price:</p>
            <p className="text-3xl font-bold text-green-800 mb-2">
              {offerDetails.newPrice}
            </p>
            <p className="text-green-600 text-lg">
              Total savings: {offerDetails.savings}
            </p>
          </div>
        </div>
      )}

      <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-6 mb-10">
        <p className="text-gray-700 text-lg">
          You&apos;ll receive a confirmation email shortly with all the details
          of your new plan.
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

export default OfferClaimed;
