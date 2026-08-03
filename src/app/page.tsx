import { Aurora } from "@/components/background";
import { FeatureGrid, Hero } from "@/components/landing";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <Aurora />
      <Hero />
      <FeatureGrid />
      <footer className="border-t border-white/5 px-6 py-10 text-center text-xs text-zinc-500">
        Built with Next.js · Tailwind · GSAP · TanStack Query · Zustand
      </footer>
    </main>
  );
}
