import React, { useState } from "react";

interface JobDetailsStepProps {
  onNext: (details: JobDetails) => void;
}

interface JobDetails {
  foundWithMigrateMate: boolean | null;
  rolesApplied: string;
  companiesEmailed: string;
  interviews: string;
}

const JobDetailsStep: React.FC<JobDetailsStepProps> = ({ onNext }) => {
  const [details, setDetails] = useState<JobDetails>({
    foundWithMigrateMate: null,
    rolesApplied: "",
    companiesEmailed: "",
    interviews: "",
  });

  const handleSelect = (
    question: keyof JobDetails,
    value: boolean | string
  ) => {
    setDetails((prev) => ({ ...prev, [question]: value }));
  };

  const handleSubmit = () => {
    onNext(details);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Congrats on the new role! 🎉
      </h1>

      <div className="mt-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Did you find this job with MigrateMate?*
          </label>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <button
              onClick={() => handleSelect("foundWithMigrateMate", true)}
              className={`p-3 border rounded-lg text-center ${
                details.foundWithMigrateMate === true
                  ? "bg-purple-100 border-purple-500"
                  : "bg-gray-100"
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => handleSelect("foundWithMigrateMate", false)}
              className={`p-3 border rounded-lg text-center ${
                details.foundWithMigrateMate === false
                  ? "bg-purple-100 border-purple-500"
                  : "bg-gray-100"
              }`}
            >
              No
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            How many roles did you apply for through Migrate Mate?*
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-5", "6-20", "20+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("rolesApplied", val)}
                className={`p-3 border rounded-lg text-center ${
                  details.rolesApplied === val
                    ? "bg-purple-100 border-purple-500"
                    : "bg-gray-100"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            How many companies did you email directly?*
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-5", "6-20", "20+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("companiesEmailed", val)}
                className={`p-3 border rounded-lg text-center ${
                  details.companiesEmailed === val
                    ? "bg-purple-100 border-purple-500"
                    : "bg-gray-100"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            How many different companies did you interview with?*
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-2", "3-5", "5+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("interviews", val)}
                className={`p-3 border rounded-lg text-center ${
                  details.interviews === val
                    ? "bg-purple-100 border-purple-500"
                    : "bg-gray-100"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={handleSubmit}
          disabled={
            !details.foundWithMigrateMate === null ||
            !details.rolesApplied ||
            !details.companiesEmailed ||
            !details.interviews
          }
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default JobDetailsStep;
