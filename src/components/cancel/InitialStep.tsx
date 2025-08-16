import React from 'react';

interface InitialStepProps {
  onNext: (hasFoundJob: boolean) => void;
}

const InitialStep: React.FC<InitialStepProps> = ({ onNext }) => {
  return (
    <div>
      <p className="text-3xl font-bold text-gray-900">Hey mate,</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">Quick one before you go.</p>
      <p className="text-4xl font-bold text-gray-900 mt-2 italic mb-4">Have you found a job yet?</p>
      <p className="text-gray-600">Whatever your answer, we just want to help you take the next step. With visa support, or by hearing how we can do better.</p>
      <div className="mt-6 space-y-3">
        <button
          onClick={() => onNext(true)}
          className="w-full text-left p-4 border border-gray-300 rounded-lg hover:border-gray-500 hover:bg-gray-50 transition-all"
        >
          Yes, I&apos;ve found a job
        </button>
        <button
          onClick={() => onNext(false)}
          className="w-full text-left p-4 border border-gray-300 rounded-lg hover:border-gray-500 hover:bg-gray-50 transition-all"
        >
          Not yet - I&apos;m still looking
        </button>
      </div>
    </div>
  );
};

export default InitialStep;
