import type { Metadata } from "next";
import Link from "next/link";

import { CreateComponentForm } from "@/components/design-system";

export const metadata: Metadata = {
  title: "New Component · Next Panel",
  description: "Add a new component to the design system catalog.",
};

export default function CreateComponentPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <Link
          href="/design-system"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-fuchsia-300"
        >
          <span aria-hidden>←</span> Back to catalog
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          New Component
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Fill in the details below to register a new component in the design system.
        </p>
      </header>

      <CreateComponentForm />
    </div>
  );
}
