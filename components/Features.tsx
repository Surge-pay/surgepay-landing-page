"use client";

import Image from "next/image";

const features = [
  {
    title: "Instant arrival",
    description: "Money lands in the recipient bank in seconds. No fees.",
    icon: "/icon1.webp",
  },
  {
    title: "Fair FX",
    description: "Mid market rate. No hidden charges. See what arrives.",
    icon: "/icon2.webp",
  },
  {
    title: "Simple flow",
    description:
      "Add recipient bank details, enter amount, review, send. That is it.",
    icon: "/icon3.webp",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-12 sm:gap-4">
          <h2 className="text-2xl font-medium text-gray-900 sm:text-3xl lg:text-4xl">
            The fastest way to send money
          </h2>
        </div>
        <div className="flex flex-col gap-6 sm:gap-22 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] lg:items-stretch">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-1 flex-col sm:w-full lg:flex-none"
            >
              <div className="flex flex-col gap-10 bg-gray-50/80 rounded-4xl p-6 sm:p-8 w-full">
                <div className="mb-4 flex justify-center">
                  <Image
                    src={feature.icon}
                    alt={`${feature.title} icon`}
                    width={100}
                    height={100}
                    className="h-24 w-24 object-contain"
                  />
                </div>
                <div className="flex w-full flex-col">
                  <h3 className="mb-2 h-14 text-xl text-center font-medium text-gray-900 sm:mb-2 sm:h-16 sm:text-2xl md:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="h-20 text-center text-sm leading-relaxed text-gray-400 sm:h-24 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
