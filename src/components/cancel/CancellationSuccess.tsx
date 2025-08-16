import React from "react";
import Image from "next/image";

interface CancellationSuccessProps {
  onNext: () => void;
  hasFoundJob?: boolean;
  foundWithMigrateMate?: boolean;
  cancellationEndDate?: string;
}
  

const CancellationSuccess: React.FC<CancellationSuccessProps> = ({
  onNext,
  hasFoundJob = false,
  foundWithMigrateMate = false,
  cancellationEndDate = "a future date",
}) => {
  

  if (!hasFoundJob) { // This covers the "Not Yet I am still looking" flow
    return (
      // TODO: For production, consider using an internationalization (i18n) library for these strings.
      <div className="w-full">

        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left panel - Content */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Sorry to see you go, mate.
            </h2>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Thanks for being with us, and you&apos;re always welcome back.
            </h2>

            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                Your subscription is set to end on {cancellationEndDate}.
              </p>
              <p>
                You&apos;ll still have full access until then. No further charges after that.
              </p>
              <p>
                Changed your mind? You can reactivate anytime before your end date.
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={onNext}
                className="w-full py-3 px-6 bg-[#8952fc] text-white font-semibold rounded-lg hover:bg-[#7b40fc] transition-colors"
              >
                Back to Jobs
              </button>
            </div>
          </div>


        </div>
      </div>
    );
  } else if (hasFoundJob && !foundWithMigrateMate) { // This covers "visa question no" flow
    return (
      // TODO: For production, consider using an internationalization (i18n) library for these strings.
      <div className="w-full">
        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left panel - Content */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your cancellation&apos;s all sorted, mate, no more charges.
            </h2>

            <div className="bg-gray-50 p-4 rounded-lg flex items-center space-x-4 mb-8">
              <Image
                src="/images/mihailo-profile.jpeg"
                alt="Mihailo Bozic"
                width={64}
                height={64}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-900">Mihailo Bozic</p>
                <p className="text-sm text-gray-600">mihailo@migratemate.co</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                I&apos;ll be reaching out soon to help with the visa side of things.
              </p>
              <p>
                We&apos;ve got your back, whether it&apos;s questions, paperwork, or just figuring out your options.
              </p>
              <p>
                Keep an eye on your inbox, I&apos;ll be in touch <span className="font-semibold">shortly</span>.
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={onNext}
                className="w-full py-3 px-6 bg-[#8952fc] text-white font-semibold rounded-lg hover:bg-[#7b40fc] transition-colors"
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } else { // Default or other cases, e.g., hasFoundJob && foundWithMigrateMate
    return (
      // TODO: For production, consider using an internationalization (i18n) library for these strings.
      <div className="w-full">

        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left panel - Content */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Sorry to see you go, mate.
            </h2>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Thanks for being with us, and you&apos;re always welcome back.
            </h2>

            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                Your subscription is set to end on {cancellationEndDate}.
              </p>
              <p>
                You&apos;ll still have full access until then. No further charges after that.
              </p>
              <p>
                Changed your mind? You can reactivate anytime before your end date.
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={onNext}
                className="w-full py-3 px-6 bg-[#8952fc] text-white font-semibold rounded-lg hover:bg-[#7b40fc] transition-colors"
              >
                Back to Jobs
              </button>
            </div>
          </div>


        </div>
      </div>
    );
  }
};

export default CancellationSuccess;
