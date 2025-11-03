"use client";

import { Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <nav className="fixed left-1/2 top-6 z-50 w-full max-w-6xl -translate-x-1/2">
      <div className="mx-6 rounded-2xl border border-border bg-background/80 backdrop-blur-md px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Circle className="w-5 h-5 fill-foreground" />
            <span className="text-lg font-medium text-foreground">
              Surgepay
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#benefits"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Benefits
            </a>
            <a
              href="#faq"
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
