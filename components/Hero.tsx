"use client";

import { useState } from "react";

export function Hero() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log("Email:", email);
  };

  return (
    <section className="flex min-h-screen items-center justify-center px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="w-full max-w-6xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500/80 via-purple-600/80 to-indigo-800/80 px-6 py-12 shadow-2xl backdrop-blur-sm sm:rounded-3xl sm:px-12 sm:py-16 md:px-16 md:py-20 lg:px-24 lg:py-28 xl:px-32 xl:py-36 2xl:px-40 2xl:py-44">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/Doznaka_poster.jpg"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source
              src="https://kq9beukllud8zruz.public.blob.vercel-storage.com/cool_cities_optimized-PuLNpaUtm4STaZwukN4JcNIZ5XaUVf.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Content */}
          <div className="flex flex-col items-center relative z-10 mx-auto max-w-4xl text-center">
            <h1
              className="mb-4 text-4xl font-bold leading-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ opacity: 1, transition: "opacity 0.3s ease-in-out" }}
            >
              Send money to India
            </h1>
            <p
              className="mb-8 text-lg leading-relaxed text-white/90 sm:mb-12 sm:text-xl md:text-2xl lg:text-3xl"
              style={{ opacity: 1, transition: "opacity 0.3s ease-in-out" }}
            >
              In seconds. No fees. Google rates.
            </p>
            <form
              className="mb-6"
              onSubmit={handleSubmit}
              style={{ opacity: 1, transition: "opacity 0.3s ease-in-out" }}
            >
              <div className="mx-auto flex max-w-md flex-row gap-3">
                <input
                  className="flex h-9 w-full flex-1 rounded-xl border-0 bg-white/20 px-4 py-5 text-sm text-white placeholder-white/70 shadow-sm transition-colors focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:py-6 sm:text-base"
                  type="email"
                  placeholder="Email address"
                  style={{
                    fontSize: "16px",
                    transition:
                      "background-color 0.1s ease-in-out, box-shadow 0.1s ease-in-out",
                  }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name="email"
                />
                <button
                  className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-xl bg-white px-4 py-5 text-sm font-bold text-gray-900 shadow transition-all duration-200 hover:scale-105 hover:bg-gray-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 focus-visible:outline-none focus-visible:ring-1 sm:px-6 sm:py-6 sm:text-base"
                  type="submit"
                >
                  Get notified
                </button>
              </div>
            </form>
            <div
              className="flex justify-center"
              style={{ opacity: 1, transition: "opacity 0.3s ease-in-out" }}
            >
              <a
                href="mailto:support@surgepay.com"
                className="inline-flex items-center justify-center rounded-xl bg-white/20 px-4 py-3 text-xs font-medium text-white hover:scale-105 hover:bg-white/30 sm:px-6 sm:py-4 sm:text-sm"
                style={{
                  transition:
                    "transform 0.1s ease-in-out, background-color 0.1s ease-in-out",
                }}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
