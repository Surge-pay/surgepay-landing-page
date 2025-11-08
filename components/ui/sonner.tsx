"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";
import { useEffect, useState } from "react";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Sonner
        theme="light"
        className="toaster group"
        style={
          {
            "--normal-bg": "#ffffff",
            "--normal-text": "#000000",
            "--normal-border": "#e5e7eb",
          } as React.CSSProperties
        }
        {...props}
      />
    );
  }

  return (
    <Sonner
      theme={(theme as ToasterProps["theme"]) || "light"}
      className="toaster group"
      style={
        {
          "--normal-bg": "#ffffff",
          "--normal-text": "#000000",
          "--normal-border": "#e5e7eb",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
