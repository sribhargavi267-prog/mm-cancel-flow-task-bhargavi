import React from "react";
import { DOWSELL_OFFER } from "@/constants/cancellation";
import { CancellationFormData } from "@/types/cancellation";

interface DownsellOffersProps {
  onNext: (data: { selectedOffer: string | null }) => void;
  onKeepSubscription: () => void;
  formData: CancellationFormData;
}

const DownsellOffers: React.FC<DownsellOffersProps> = ({ onNext }) => {
  const handleAcceptOffer = () => {
    onNext({ selectedOffer: DOWSELL_OFFER.id });
  };

  const handleDeclineOffer = () => {
    onNext({ selectedOffer: null });
  };

  return (
    <div className="max-w-md">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Don&apos;t leave us yet!
      </h1>

      <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-8 mb-10 text-center">
        <h2 className="text-2xl font-bold text-purple-800 mb-4">
          Here&apos;s $10 off until you find a job.
        </h2>
        <div className="text-4xl font-bold text-purple-600 mb-2">
          {DOWSELL_OFFER.discountedPrice}
          <span className="text-lg font-medium text-gray-500">/month</span>{" "}
          <s className="text-xl text-gray-400">
            {DOWSELL_OFFER.originalPrice}/month
          </s>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          You won&apos;t be charged until your next billing date.
        </p>
        <button
          onClick={handleAcceptOffer}
          className="w-full py-4 px-8 bg-green-500 text-white font-semibold text-lg rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Get $10 off
        </button>
      </div>

      <button
        onClick={handleDeclineOffer}
        className="w-full py-4 px-8 bg-purple-600 text-white font-semibold text-lg rounded-xl hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        No thanks, cancel my subscription
      </button>
    </div>
  );
};

export default DownsellOffers;
