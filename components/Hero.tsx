"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type SubscribeResponse = {
  message?: string;
  error?: string;
};

type Coordinates = {
  latitude: number;
  longitude: number;
};

export function Hero() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [isVisible, setIsVisible] = useState({
    title: false,
    description: false,
    form: false,
  });

  useEffect(() => {
    setIsVisible({ title: true, description: false, form: false });
    const timer1 = setTimeout(() => {
      setIsVisible((prev) => ({ ...prev, description: true }));
    }, 50);
    const timer2 = setTimeout(() => {
      setIsVisible((prev) => ({ ...prev, form: true }));
    }, 100);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoordinates({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          setCoordinates(null);
        },
        { timeout: 5000, enableHighAccuracy: false }
      );
    }
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post<SubscribeResponse>("/api/subscribe", {
        email: email.trim(),
        coordinates: coordinates || undefined,
      });
      if (response.data.message) {
        toast.success(response.data.message);
        setEmail("");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorResponse = error.response?.data as
          | SubscribeResponse
          | undefined;
        toast.error(
          errorResponse?.error || "Failed to subscribe. Please try again."
        );
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center px-4 sm:px-6 sm:pt-20">
      <div className="w-full max-w-6xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100/80 via-gray-200/80 to-gray-300/80 px-6 py-[6rem] shadow-2xl backdrop-blur-sm sm:rounded-3xl sm:px-12 sm:py-[7rem] md:px-16 md:py-[7.75rem] lg:px-24 lg:py-[9.75rem] xl:px-32 xl:py-[11.75rem] 2xl:px-40 2xl:py-[13.75rem]">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/poster.png"
            className="absolute inset-0 h-full w-full object-cover"
            aria-label="Background video showing city street scene"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="flex flex-col items-center relative z-10 mx-auto max-w-4xl text-center">
            <h1
              className="mb-4 text-4xl font-bold leading-tight text-white sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl"
              style={{
                opacity: isVisible.title ? 1 : 0,
                transform: isVisible.title
                  ? "translateY(0)"
                  : "translateY(20px)",
                transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
              }}
            >
              Send money to South Asia
            </h1>
            <p
              className="mb-8 text-lg leading-relaxed text-white/90 sm:mb-12 sm:text-xl md:text-2xl lg:text-3xl"
              style={{
                opacity: isVisible.description ? 1 : 0,
                transform: isVisible.description
                  ? "translateY(0)"
                  : "translateY(20px)",
                transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
              }}
            >
              In seconds. No fees. Google rates.
            </p>
            <form
              className="mb-6"
              onSubmit={handleSubmit}
              style={{
                opacity: isVisible.form ? 1 : 0,
                transform: isVisible.form
                  ? "translateY(0)"
                  : "translateY(20px)",
                transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
              }}
            >
              <div className="mx-auto flex max-w-md flex-row gap-3">
                <input
                  className="flex h-12 w-full flex-1 rounded-xl border-0 bg-white/20 px-4 text-sm text-white placeholder-white/70 shadow-sm transition-colors focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:text-base"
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
                  disabled={isLoading}
                  required
                />
                <Button
                  className="h-12 rounded-full"
                  size="lg"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Subscribing..." : "Get notified"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
