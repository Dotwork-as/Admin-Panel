"use client";

import type { CloseButtonProps, IconProps } from "react-toastify";

import {
  useErrorIconPresenter,
  useInfoIconPresenter,
  useSuccessIconPresenter,
  useWarningIconPresenter,
} from "./use-toast-icons-presenter";

export function toastIcons({ type }: IconProps) {
  switch (type) {
    case "success":
      return <SuccessIcon />;
    case "error":
      return <ErrorIcon />;
    case "warning":
      return <WarningIcon />;
    case "info":
      return <InfoIcon />;
    default:
      return <InfoIcon />;
  }
}

export function ToastCloseButton({ closeToast }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label="Dismiss notification"
      onClick={closeToast}
      className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center self-center rounded-lg text-zinc-500 transition-all duration-200 hover:rotate-90 hover:bg-white/8 hover:text-zinc-100"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  );
}

const SPARKLE_COUNT = 6;

function SuccessIcon() {
  const { rootRef, ringRef, checkRef, sparkleRefs } = useSuccessIconPresenter();
  return (
    <span
      ref={rootRef}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full bg-linear-to-br from-emerald-400 to-teal-500 opacity-40 blur-md" />
      <span className="absolute inset-0 rounded-full border border-emerald-300/40 bg-emerald-400/10" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative text-emerald-200 drop-shadow-[0_0_6px_rgba(52,211,153,0.5)]"
      >
        <circle
          ref={ringRef}
          cx="12"
          cy="12"
          r="9.5"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
        />
        <path
          ref={checkRef}
          d="M7.5 12.5 10.5 15.5 16.5 8.5"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
          strokeWidth="2.5"
        />
      </svg>
      {Array.from({ length: SPARKLE_COUNT }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            sparkleRefs.current[i] = el;
          }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200 opacity-0 shadow-[0_0_8px_rgba(167,243,208,0.9)]"
        />
      ))}
    </span>
  );
}

function ErrorIcon() {
  const { rootRef, ringRef, line1Ref, line2Ref } = useErrorIconPresenter();
  return (
    <span
      ref={rootRef}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full bg-linear-to-br from-rose-400 to-red-500 opacity-40 blur-md" />
      <span className="absolute inset-0 rounded-full border border-rose-300/40 bg-rose-400/10" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative text-rose-200 drop-shadow-[0_0_6px_rgba(248,113,113,0.5)]"
      >
        <circle
          ref={ringRef}
          cx="12"
          cy="12"
          r="9.5"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
        />
        <line
          ref={line1Ref}
          x1="8"
          y1="8"
          x2="16"
          y2="16"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
          strokeWidth="2.6"
        />
        <line
          ref={line2Ref}
          x1="16"
          y1="8"
          x2="8"
          y2="16"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
          strokeWidth="2.6"
        />
      </svg>
    </span>
  );
}

function WarningIcon() {
  const { rootRef, triangleRef, stemRef, dotRef } = useWarningIconPresenter();
  return (
    <span
      ref={rootRef}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full bg-linear-to-br from-amber-400 to-orange-500 opacity-40 blur-md" />
      <span className="absolute inset-0 rounded-full border border-amber-300/40 bg-amber-400/10" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative text-amber-200 drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]"
      >
        <path
          ref={triangleRef}
          d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
        />
        <line ref={stemRef} x1="12" y1="9" x2="12" y2="14" strokeWidth="2.6" />
        <circle ref={dotRef} cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

function InfoIcon() {
  const { rootRef, ringRef, stemRef, dotRef } = useInfoIconPresenter();
  return (
    <span
      ref={rootRef}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center"
      aria-hidden
    >
      <span className="absolute inset-0 rounded-full bg-linear-to-br from-indigo-400 to-fuchsia-500 opacity-40 blur-md" />
      <span className="absolute inset-0 rounded-full border border-indigo-300/40 bg-indigo-400/10" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative text-indigo-200 drop-shadow-[0_0_6px_rgba(129,140,248,0.55)]"
      >
        <circle
          ref={ringRef}
          cx="12"
          cy="12"
          r="9.5"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1}
        />
        <circle ref={dotRef} cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
        <line ref={stemRef} x1="12" y1="11.5" x2="12" y2="16.5" strokeWidth="2.4" />
      </svg>
    </span>
  );
}
