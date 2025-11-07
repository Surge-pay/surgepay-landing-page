import Link from "next/link";
import { ComponentProps } from "react";

export const Logo = (props: ComponentProps<"svg">) => {
  return (
    <Link href="/">
      <svg
        viewBox="0 0 106 106"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <rect width="106" height="106" rx="26.5" fill="#0052FF" />
        <path
          d="M53.1142 89.6659C73.3012 89.6659 89.6659 73.3012 89.6659 53.1142C89.6659 32.9273 73.3012 16.5625 53.1142 16.5625C32.9273 16.5625 16.5625 32.9273 16.5625 53.1142C16.5625 73.3012 32.9273 89.6659 53.1142 89.6659Z"
          fill="white"
        />
      </svg>
    </Link>
  );
};
