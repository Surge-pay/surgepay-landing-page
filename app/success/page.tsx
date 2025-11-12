import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | SurgePay",
  description: "Thank you for subscribing to SurgePay updates.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <section className="flex min-h-[calc(100vh-200px)] items-center justify-center px-4 sm:px-6">
        <div className="w-full max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-green-100 p-4">
              <CheckCircle2 className="h-16 w-16 text-green-600" />
            </div>
          </div>
          <h1 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Thank You!
          </h1>
          <p className="mb-8 text-lg text-gray-600 sm:text-xl">
            Awesome! You have successfully subscribed to SurgePay updates.
          </p>
          <p className="mb-8 text-base text-gray-500">
            We&apos;ll keep you informed about our latest features and launch
            updates.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
