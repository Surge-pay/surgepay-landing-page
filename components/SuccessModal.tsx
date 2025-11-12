"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

function getSubscribedFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("subscribed") === "true";
}

export function SuccessModal() {
  const router = useRouter();
  const [isManuallyClosed, setIsManuallyClosed] = useState(false);
  const subscribed = getSubscribedFromUrl();
  const isOpen = subscribed && !isManuallyClosed;

  const handleClose = () => {
    setIsManuallyClosed(true);
    const newUrl = window.location.pathname;
    router.replace(newUrl, { scroll: false });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          className={cn(
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 w-full max-w-[calc(100%-2rem)] max-h-[calc(100vh-2rem)] translate-x-[-50%] translate-y-[-50%] overflow-auto rounded-2xl border-0 p-0 shadow-2xl duration-200 sm:max-w-sm"
          )}
        >
          <div className="relative bg-background">
            <div className="relative w-full">
              <Image
                src="/subscribed.svg"
                alt="Success illustration"
                width={400}
                height={400}
                className="w-full object-contain "
              />
            </div>
            <div className="p-8">
              <DialogHeader>
                <DialogTitle className="text-center text-3xl font-bold">
                  You&apos;re all set!
                </DialogTitle>
                <DialogDescription className="mt-4 text-center text-base">
                  Awesome! You have successfully subscribed to SurgePay updates.
                  We&apos;ll keep you informed about our latest features and
                  launch updates.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-8 flex justify-center">
                <Button
                  onClick={handleClose}
                  size="lg"
                  variant="default"
                  className="rounded-full"
                >
                  Got it
                </Button>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
