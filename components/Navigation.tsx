"use client";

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
  return (
    <nav className="fixed left-1/2 top-6 z-50 w-full max-w-6xl -translate-x-1/2">
      <div className="mx-6 rounded-2xl border border-border bg-background/80 backdrop-blur-md px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo className="w-8 h-8" />

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              onClick={handleSmoothScroll}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#benefits"
              onClick={handleSmoothScroll}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Benefits
            </a>
            <a
              href="#faq"
              onClick={handleSmoothScroll}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </a>
          </div>

          {/* Coming Soon Button */}
          <Button className="rounded-full" size="lg">
            Coming soon
          </Button>
        </div>
      </div>
    </nav>
  );
}
