"use client";

import { ImageWithFallback } from "./ImageWithFallback";

export function ValueProposition() {
  return (
    <section id="benefits" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-12 sm:gap-4">
          <h2 className="text-2xl font-medium text-gray-900 sm:text-3xl lg:text-4xl">
            Built for sending money globally
          </h2>
          <p className="max-w-4xl text-base text-gray-400 sm:text-lg">
            Licensed partners move the money. We never hold your funds.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div
          className="grid grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-5 lg:grid-rows-2"
          style={{ minHeight: "320px" }}
        >
          {/* Card 1 - Large (2x2) */}
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-4 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:min-h-0 sm:p-6 lg:col-span-2 lg:row-span-2 lg:p-8">
            <ImageWithFallback
              src="/feature5.avif"
              alt="Growth feature"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-center text-xl font-semibold text-white drop-shadow-lg sm:text-2xl lg:text-3xl">
                Send to family in seconds
              </p>
            </div>
          </div>

          {/* Card 2 - Top Middle (2x1) */}
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:min-h-0 sm:p-4 lg:col-span-2 lg:p-5">
            <ImageWithFallback
              src="/feature2.avif"
              alt="Zero fee feature"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:items-end sm:justify-end">
              <p className="text-center text-base font-semibold text-white drop-shadow-lg sm:text-right sm:text-lg lg:text-lg">
                No fees on transfers
              </p>
            </div>
          </div>

          {/* Card 3 - Top Right (1x1) */}
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:min-h-0 sm:p-4 lg:col-span-1 lg:p-5">
            <ImageWithFallback
              src="/feature3.avif"
              alt="Mid market FX"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-center text-sm font-semibold text-white drop-shadow-lg sm:text-base lg:text-lg">
                Mid market FX
              </p>
            </div>
          </div>

          {/* Card 4 - Bottom Middle (1x1) */}
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:min-h-0 sm:p-4 lg:col-span-1 lg:p-5">
            <ImageWithFallback
              src="/feature4.avif"
              alt="Live tracking"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-center text-sm font-semibold text-white drop-shadow-lg sm:text-base lg:text-lg">
                Live transfer tracking
              </p>
            </div>
          </div>

          {/* Card 5 - Bottom Right (2x1) */}
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:min-h-0 sm:p-4 lg:col-span-2 lg:p-5">
            <ImageWithFallback
              src="/feature1.avif"
              alt="Direct to Indian banks"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:items-end sm:justify-end">
              <p className="text-center text-sm font-semibold text-white drop-shadow-lg sm:text-right sm:text-base lg:text-base">
                Direct to Indian bank accounts
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
