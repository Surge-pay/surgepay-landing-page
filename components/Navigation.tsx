"use client";

import { useState, useEffect } from "react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

function handleSmoothScroll(
  e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
) {
  e.preventDefault();
  const href =
    e.currentTarget.getAttribute("href") ||
    e.currentTarget.getAttribute("data-href");
  if (!href || !href.startsWith("#")) return;
  const targetId = href.slice(1);
  const element = document.getElementById(targetId);
  if (element) {
    const offset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
  const checkbox = document.getElementById(
    "mobile-menu-toggle"
  ) as HTMLInputElement;
  if (checkbox) {
    checkbox.checked = false;
  }
}

export function Navigation() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOverlayClick = () => {
    const checkbox = document.getElementById(
      "mobile-menu-toggle"
    ) as HTMLInputElement;
    if (checkbox) {
      checkbox.checked = false;
    }
  };

  return (
    <>
      <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />
      <nav className="fixed left-1/2 top-6 z-50 w-full max-w-6xl -translate-x-1/2">
        <div
          className={`mx-6 rounded-2xl bg-background/80 backdrop-blur-md px-6 py-4 ${
            hasScrolled ? "shadow-lg" : ""
          }`}
        >
          <div className="relative flex items-center justify-between">
            <Logo className="w-8 h-8" />
            <div className="absolute left-1/2 hidden -translate-x-1/2 md:flex items-center gap-2">
              <a
                href="#features"
                onClick={handleSmoothScroll}
                className="rounded-full px-4 py-2 text-muted-foreground hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#benefits"
                onClick={handleSmoothScroll}
                className="rounded-full px-4 py-2 text-muted-foreground hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                Benefits
              </a>
              <a
                href="#faq"
                onClick={handleSmoothScroll}
                className="rounded-full px-4 py-2 text-muted-foreground hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button className="rounded-full" size="lg">
                Coming soon
              </Button>
              <label
                htmlFor="mobile-menu-toggle"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-gray-100 transition-colors hover:bg-gray-200 md:hidden"
                aria-label="Open menu"
              >
                <svg
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
            </div>
          </div>
        </div>
      </nav>
      <div className="fixed inset-0 z-50 hidden peer-checked:block md:hidden">
        <div
          className="absolute z-40 cursor-pointer bg-black/50"
          style={{ width: "100vw", height: "100vh" }}
          onClick={handleOverlayClick}
        />
        <div className="absolute left-1/2 top-0 z-50 -translate-x-1/2 pt-16">
          <div
            className="relative w-full min-w-[20rem] max-w-sm rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <span className="text-lg font-semibold text-gray-900">Menu</span>
              <label
                htmlFor="mobile-menu-toggle"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-gray-100 transition-colors hover:bg-gray-200"
                aria-label="Close menu"
              >
                <svg
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </label>
            </div>
            <div className="px-6 py-6">
              <nav className="space-y-2">
                <button
                  data-href="#features"
                  onClick={handleSmoothScroll}
                  className="flex w-full items-center rounded-lg px-4 py-3 text-left text-base font-medium text-gray-700 transition-colors hover:bg-gray-100"
                >
                  Features
                </button>
                <button
                  data-href="#benefits"
                  onClick={handleSmoothScroll}
                  className="flex w-full items-center rounded-lg px-4 py-3 text-left text-base font-medium text-gray-700 transition-colors hover:bg-gray-100"
                >
                  Benefits
                </button>
                <button
                  data-href="#faq"
                  onClick={handleSmoothScroll}
                  className="flex w-full items-center rounded-lg px-4 py-3 text-left text-base font-medium text-gray-700 transition-colors hover:bg-gray-100"
                >
                  FAQ
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
