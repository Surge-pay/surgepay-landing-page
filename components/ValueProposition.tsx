"use client";

import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { StripedPattern } from "@/components/magicui/striped-pattern";
import { Ripple } from "@/components/ui/ripple";
import { cn } from "@/lib/utils";

export function ValueProposition() {
  return (
    <section id="benefits" className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-12 sm:gap-4">
          <h2 className="text-2xl font-medium text-white sm:text-3xl lg:text-4xl">
            Built for sending money globally
          </h2>
          <p className="max-w-4xl text-base text-gray-400 sm:text-lg">
            Licensed partners move the money. We never hold your funds.
          </p>
        </div>
        <div
          className="grid grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-5 lg:grid-rows-2"
          style={{ minHeight: "320px" }}
        >
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-4 sm:min-h-0 sm:p-6 lg:col-span-2 lg:row-span-2 lg:p-8">
            <div className="absolute inset-0 z-0">
              <Ripple />
            </div>
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <p className="text-center text-xl font-semibold text-gray-900 sm:text-2xl lg:text-3xl">
                Send to family in seconds
              </p>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 sm:min-h-0 sm:p-4 lg:col-span-2 lg:p-5">
            <InteractiveGridPattern
              className={cn(
                "absolute inset-0 z-0 opacity-30 mask-[radial-gradient(400px_circle_at_center,white,transparent)]"
              )}
              width={20}
              height={20}
              squares={[80, 80]}
              squaresClassName="hover:fill-blue-500"
            />
            <div className="absolute inset-0 z-10 flex items-center justify-center p-4 sm:items-end sm:justify-end">
              <p className="text-center text-base font-semibold text-gray-900 sm:text-right sm:text-lg lg:text-lg">
                No fees on transfers
              </p>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 sm:min-h-0 sm:p-4 lg:col-span-1 lg:p-5">
            <div className="absolute inset-0 z-0">
              <StripedPattern className="text-gray-200" />
            </div>
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <p className="text-center text-sm font-semibold text-gray-900 sm:text-base lg:text-lg">
                Mid market FX
              </p>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 sm:min-h-0 sm:p-4 lg:col-span-1 lg:p-5">
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <p className="text-center text-sm font-semibold text-gray-900 sm:text-base lg:text-lg">
                Live transfer tracking
              </p>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-white p-3 sm:min-h-0 sm:p-4 lg:col-span-2 lg:p-5">
            <FlickeringGrid
              className="absolute inset-0 z-0 mask-[radial-gradient(450px_circle_at_center,white,transparent)]"
              squareSize={4}
              gridGap={6}
              color="#60A5FA"
              maxOpacity={0.2}
              flickerChance={0.1}
              height={800}
              width={800}
            />
            <div className="absolute inset-0 z-10 flex items-center justify-center p-4 sm:items-end sm:justify-end">
              <p className="text-center text-sm font-semibold text-gray-900 sm:text-right sm:text-base lg:text-base">
                Direct to Indian bank accounts
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
