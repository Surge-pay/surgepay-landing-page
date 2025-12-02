"use client";

import Image from "next/image";

type Backer = {
  name: string;
  logo: string;
  url: string;
};

type Angel = {
  name: string;
  url?: string;
};

const backers: Backer[] = [
  {
    name: "Antler",
    logo: "/antlerLogo.svg",
    url: "https://www.antler.co",
  },
  {
    name: "Press Start Capital",
    logo: "/pressCapitalLogo.png",
    url: "https://pressstartcapital.com",
  },
];

const angles: Angel[] = [
  { name: "Leslie Tam" },
  { name: "Kyle Wang" },
  { name: "Stephan Wong" },
];

export function BackedBy() {
  return (
    <section className="pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12">
          <h2 className="text-lg font-medium text-gray-900 sm:text-xl lg:text-2xl">
            Backed by
          </h2>
          <div className="flex flex-row flex-wrap items-center gap-6 sm:gap-8 lg:gap-12">
            {backers.map((backer) => (
              <a
                key={backer.name}
                href={backer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70 focus:opacity-70"
                aria-label={`Visit ${backer.name} website`}
              >
                <Image
                  src={backer.logo}
                  alt={backer.name}
                  width={100}
                  height={50}
                  className="h-auto w-auto max-h-6 object-contain sm:max-h-8"
                />
              </a>
            ))}
            {angles.map((angel) => (
              <span
                key={angel.name}
                className="text-sm text-gray-900 sm:text-base"
              >
                {angel.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
