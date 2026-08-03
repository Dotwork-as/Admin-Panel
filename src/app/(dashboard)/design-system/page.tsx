import type { Metadata } from "next";

import { ComponentsTable } from "@/components/design-system";

export const metadata: Metadata = {
  title: "Design System · Next Panel",
  description: "Browse and manage the component catalog.",
};

export default function DesignSystemPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="text-xs font-medium tracking-wider text-fuchsia-300/80 uppercase">
          Catalog
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Design System
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Every component in the library — filter, sort and manage entries from one place.
        </p>
      </header>

      <ComponentsTable />
    </div>
  );
}
