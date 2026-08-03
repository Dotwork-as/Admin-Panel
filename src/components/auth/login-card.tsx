"use client";

import { Tabs } from "@/components/ui";

import { EmailForm } from "./email-form";
import { PhoneForm } from "./phone-form";
import { useLoginCardPresenter } from "./use-login-card-presenter";

export function LoginCard() {
  const { method, onMethodChange, rootRef, formRef } = useLoginCardPresenter();

  return (
    <div ref={rootRef} className="relative w-full max-w-md">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-white/3 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        <span className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <span className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative p-8">
        <div className="auth-stagger flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h1>
          <p className="text-sm text-zinc-400">
            Sign in to access the panel. Pick whichever method works for you.
          </p>
        </div>

        <div className="auth-stagger mt-6">
          <Tabs value={method} onChange={onMethodChange}>
            <Tabs.List>
              <Tabs.Trigger value="email">
                <MailIcon />
                <span>Email</span>
              </Tabs.Trigger>
              <Tabs.Trigger value="phone">
                <PhoneIcon />
                <span>Phone</span>
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs>
        </div>

        <div ref={formRef} className="auth-stagger mt-6">
          {method === "email" ? <EmailForm /> : <PhoneForm />}
        </div>

        <p className="auth-stagger mt-8 text-center text-xs text-zinc-500">
          By signing in you agree to the company&apos;s acceptable use policy.
        </p>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.78a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.88.34 1.82.58 2.78.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
