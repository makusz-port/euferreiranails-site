import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function Crown({ className = "", ...props }: P) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 26 L2 8 L14 17 L24 4 L34 17 L46 8 L44 26 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <line
        x1="5"
        y1="29.5"
        x2="43"
        y2="29.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="19" r="2.2" fill="currentColor" />
      <circle cx="12.5" cy="22" r="1.6" fill="currentColor" />
      <circle cx="35.5" cy="22" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Sparkle({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M12 0 C12.9 7.8 16.2 11.1 24 12 C16.2 12.9 12.9 16.2 12 24 C11.1 16.2 7.8 12.9 0 12 C7.8 11.1 11.1 7.8 12 0 Z" />
    </svg>
  );
}

export function SparkleSmall({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M12 2 C12.6 8.4 15.6 11.4 22 12 C15.6 12.6 12.6 15.6 12 22 C11.4 15.6 8.4 12.6 2 12 C8.4 11.4 11.4 8.4 12 2 Z" />
    </svg>
  );
}
