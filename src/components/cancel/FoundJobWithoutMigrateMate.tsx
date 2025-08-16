import React, { useState } from "react";

interface FoundJobWithoutMigrateMateProps {
  onNext: (details: VisaDetails) => void;
}

interface VisaDetails {
  hasLawyer: boolean | null;
  visaType: string;
}

const FoundJobWithoutMigrateMate: React.FC<FoundJobWithoutMigrateMateProps> = ({
  onNext,
}) => {
  const [hasLawyer, setHasLawyer] = useState<boolean | null>(null);
  const [visaType, setVisaType] = useState("");

  const handleSubmit = () => {
    onNext({ hasLawyer, visaType });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        You landed the job! Even if not through us, let&apos;s help you with
        your visa.
      </h1>

      <div className="mt-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Is your company providing an immigration lawyer to help with your
            visa?*
          </label>
          <div className="mt-2 flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="hasLawyer"
                onChange={() => setHasLawyer(true)}
                className="h-4 w-4 text-purple-600 border-gray-300"
              />
              <span className="ml-2">Yes</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="hasLawyer"
                onChange={() => setHasLawyer(false)}
                className="h-4 w-4 text-purple-600 border-gray-300"
              />
              <span className="ml-2">No</span>
            </label>
          </div>
        </div>

        {hasLawyer !== null && (
          <div>
            <label
              htmlFor="visaType"
              className="block text-sm font-medium text-gray-700"
            >
              {hasLawyer
                ? "What visa will you be applying for?*"
                : "We can connect you with one of our trusted partners. Which visa would you like to apply for?*"}
            </label>
            <input
              type="text"
              id="visaType"
              value={visaType}
              onChange={(e) => setVisaType(e.target.value)}
              className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2"
              placeholder="Enter visa type..."
            />
          </div>
        )}
      </div>

      <div className="mt-8">
        <button
          onClick={handleSubmit}
          disabled={hasLawyer === null || !visaType}
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Complete cancellation
        </button>
      </div>
    </div>
  );
};

export default FoundJobWithoutMigrateMate;
