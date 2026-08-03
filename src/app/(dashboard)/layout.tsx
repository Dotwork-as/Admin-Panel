import type { ReactNode } from "react";

import { Sidebar, Topbar } from "@/components/dashboard";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-zinc-950">
      <span
        aria-hidden
        className="pointer-events-none fixed top-0 left-1/4 -z-10 h-[40rem] w-160 -translate-x-1/2 rounded-full bg-indigo-500/8 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none fixed right-0 bottom-0 -z-10 h-[36rem] w-[36rem] translate-x-1/4 rounded-full bg-fuchsia-500/8 blur-3xl"
      />

      <Sidebar />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="min-h-0 flex-1 overflow-y-auto px-6 py-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
