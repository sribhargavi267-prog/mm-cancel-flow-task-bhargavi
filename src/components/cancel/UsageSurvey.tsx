import React, { useState } from "react";

interface UsageSurveyProps {
  onNext: (answers: UsageAnswers) => void;
}

interface UsageAnswers {
  rolesApplied: string;
  companiesEmailed: string;
  interviews: string;
}

const UsageSurvey: React.FC<UsageSurveyProps> = ({ onNext }) => {
  const [answers, setAnswers] = useState<UsageAnswers>({
    rolesApplied: "",
    companiesEmailed: "",
    interviews: "",
  });

  const handleSelect = (question: keyof UsageAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Help us understand how you were using Migrate Mate.
      </h1>
      <p className="text-gray-600 mt-2">
        Mind letting us know why you&apos;re cancelling? It helps us understand
        your experience and improve the platform.*
      </p>

      <div className="mt-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            How many roles did you apply for through Migrate Mate?
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-5", "6-20", "20+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("rolesApplied", val)}
                className={`p-3 border rounded-lg text-center ${
                  answers.rolesApplied === val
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
            How many companies did you email directly?
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-5", "6-20", "20+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("companiesEmailed", val)}
                className={`p-3 border rounded-lg text-center ${
                  answers.companiesEmailed === val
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
            How many different companies did you interview with?
          </label>
          <div className="mt-2 grid grid-cols-4 gap-4">
            {["0", "1-2", "3-5", "5+"].map((val) => (
              <button
                key={val}
                onClick={() => handleSelect("interviews", val)}
                className={`p-3 border rounded-lg text-center ${
                  answers.interviews === val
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
          onClick={() => onNext(answers)}
          disabled={
            !answers.rolesApplied ||
            !answers.companiesEmailed ||
            !answers.interviews
          }
          className="w-full py-3 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-300"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default UsageSurvey;
