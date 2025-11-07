"use client";

import { useState, useEffect } from "react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

function handleSmoothScroll(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const href = e.currentTarget.getAttribute("href");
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

  return (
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
          <Button className="rounded-full" size="lg">
            Coming soon
          </Button>
        </div>
      </div>
    </nav>
  );
}
