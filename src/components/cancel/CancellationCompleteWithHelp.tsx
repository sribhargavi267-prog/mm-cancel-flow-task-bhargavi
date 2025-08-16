import React from "react";
import Image from "next/image";

interface CancellationCompleteWithHelpProps {
  onNext: () => void;
}

const CancellationCompleteWithHelp: React.FC<
  CancellationCompleteWithHelpProps
> = ({ onNext }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
        Your cancellation&apos;s all sorted, mate, no more charges.
      </h1>

      <div className="mt-8 p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center">
          <Image
            src="/user-avatar.png"
            alt="Mihailo Bozic"
            width={48}
            height={48}
            className="w-12 h-12 rounded-full"
          />
          <div className="ml-4">
            <p className="font-semibold">Mihailo Bozic</p>
            <p className="text-sm text-gray-500">
              &lt;mihailo@migratemate.co&gt;
            </p>
          </div>
        </div>
        <p className="text-gray-600 mt-4">
          I&apos;ll be reaching out soon to help with the visa side of things.
        </p>
        <p className="text-gray-600 mt-2">
          We&apos;ve got your back, whether it&apos;s questions, paperwork, or
          just figuring out your options.
        </p>
        <p className="text-gray-600 mt-2">
          Keep an eye on your inbox, I&apos;ll be in touch{" "}
          <span className="font-semibold">shortly</span>.
        </p>
      </div>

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

export default CancellationCompleteWithHelp;
