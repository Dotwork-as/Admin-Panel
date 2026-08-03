import type { ReactNode } from "react";

import { Aurora } from "@/components/background";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative grid min-h-screen w-full lg:grid-cols-2">
      <Aurora />

      <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/5 p-12 lg:flex">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 via-fuchsia-500 to-pink-500 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30">
            N
          </span>
          <span className="text-sm tracking-wider text-zinc-300 uppercase">Next Panel</span>
        </div>

        <div className="flex max-w-md flex-col gap-6">
          <h2 className="text-4xl leading-[1.1] font-semibold tracking-tight text-white">
            Sign in to keep the company moving.
          </h2>
          <p className="text-base text-zinc-400">
            The internal admin panel for operations, support and engineering. Authenticated, audited
            and built for speed.
          </p>
          <ul className="flex flex-col gap-3 text-sm text-zinc-400">
            {[
              "End-to-end encrypted sessions",
              "Email and phone-based sign-in",
              "Granular role-based permissions",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/5 text-fuchsia-300">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} The Company. Internal use only.
        </p>
      </section>

      <section className="relative flex items-center justify-center px-4 py-12 sm:px-8">
        {children}
      </section>
    </main>
  );
}
