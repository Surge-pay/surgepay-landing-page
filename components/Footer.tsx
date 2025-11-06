"use client";

import { Logo } from "./logo";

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

export function Footer() {
  return (
    <footer className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Section - Logo and Links */}
        <div className="flex items-center justify-between pb-8">
          {/* Logo */}
          <Logo className="w-8 h-8" />

          {/* Links */}
          <div className="flex items-center space-x-12">
            <a
              href="#terms"
              onClick={handleSmoothScroll}
              className="text-sm font-bold text-gray-900 hover:text-gray-700"
            >
              Terms of Service
            </a>
            <a
              href="#privacy"
              onClick={handleSmoothScroll}
              className="text-sm font-bold text-gray-900 hover:text-gray-700"
            >
              Privacy Policy
            </a>
            <a
              href="mailto:support@surgepay.com"
              className="text-sm font-bold text-gray-900 hover:text-gray-700"
            >
              support@surgepay.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Content Grid */}
        <div className="mt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Disclaimer */}
            <div className="flex flex-col space-y-6">
              <h3 className="text-sm font-medium text-gray-600">Disclaimer</h3>
              <p className="text-xs leading-relaxed text-gray-500">
                Surgepay is a financial technology company, not a bank and not a
                custodian. We provide the app and connect you to licensed
                partners for money transmission. Surgepay does not hold customer
                funds or take custody. Transfers are provided by licensed
                partners and are subject to their terms and local laws.
                Availability may vary by state and country. Users must be 18 or
                older. Your bank may charge its own fees.
              </p>
            </div>

            {/* All rights reserved */}
            <div className="flex flex-col space-y-6">
              <p className="text-sm font-medium text-gray-600">
                All rights reserved
              </p>
              <p className="text-xs leading-relaxed text-gray-500">
                Surgepay provides a user interface that helps you send money to
                your family in India. Licensed partners move the funds. We never
                have access to customer funds or the ability to move or custody
                them. All services are subject to applicable terms and
                conditions. Users are responsible for managing their own
                accounts and understanding the risks of digital financial
                services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
