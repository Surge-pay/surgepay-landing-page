"use client";

import { ImageWithFallback } from "./ImageWithFallback";

const features = [
  {
    title: "Instant arrival",
    description: "Money lands in the recipient bank in seconds. No fees.",
    image: "/usecase1.avif",
  },
  {
    title: "Fair FX",
    description: "Mid market rate. No hidden charges. See what arrives.",
    image: "/usecase2.avif",
  },
  {
    title: "Simple flow",
    description:
      "Add recipient bank details, enter amount, review, send. That is it.",
    image: "/usecase3.avif",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-12 sm:gap-4">
          <h2 className="text-2xl font-medium text-gray-900 sm:text-3xl lg:text-4xl">
            The fastest way to send money
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-stretch gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="group relative mb-4 flex h-[250px] w-full flex-col overflow-hidden rounded-xl bg-white p-2 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-lg sm:mb-6 sm:h-[400px] sm:w-80 sm:p-3 lg:h-[400px] lg:w-80 lg:p-4">
                <ImageWithFallback
                  src={feature.image}
                  alt={`${feature.title} use case`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex w-full flex-col justify-center text-center sm:w-80">
                <h3 className="mb-2 h-14 text-xl text-center font-medium text-gray-900 sm:mb-2 sm:h-16 sm:text-2xl md:text-2xl">
                  {feature.title}
                </h3>
                <p className="h-20 text-center text-sm leading-relaxed text-gray-400 sm:h-24 sm:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
