import type { Metadata } from "next";

import {
  ActivityList,
  KPI_STATS,
  RECENT_ACTIVITY,
  REVENUE_CHART,
  RevenueChart,
  StatCard,
} from "@/components/dashboard";

export const metadata: Metadata = {
  title: "Dashboard · Next Panel",
  description: "Internal company panel — operational overview.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="text-xs font-medium tracking-wider text-fuchsia-300/80 uppercase">
          Overview
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Welcome back, DOT
        </h1>
        <p className="max-w-2xl text-sm text-zinc-400">
          Here&apos;s what&apos;s happening across the panel right now. Numbers refresh every five
          minutes.
        </p>
      </header>
      <section
        aria-label="Key performance indicators"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {KPI_STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Revenue trend</h2>
              <p className="text-sm text-zinc-400">Monthly gross revenue, last 12 months.</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs">
              {["12M", "6M", "3M", "1M"].map((range, i) => (
                <button
                  key={range}
                  type="button"
                  className={
                    i === 0
                      ? "rounded-full bg-linear-to-r from-indigo-500/30 to-fuchsia-500/30 px-3 py-1 font-medium text-white ring-1 ring-white/15"
                      : "rounded-full px-3 py-1 text-zinc-400 transition-colors hover:text-zinc-100"
                  }
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 h-72 w-full">
            <RevenueChart data={REVENUE_CHART} />
          </div>
        </div>

        <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Recent activity</h2>
              <p className="text-sm text-zinc-400">Latest moves across your org.</p>
            </div>
            <button
              type="button"
              className="text-xs font-medium text-fuchsia-300 transition-colors hover:text-fuchsia-200"
            >
              View all
            </button>
          </div>
          <div className="mt-2 flex-1">
            <ActivityList items={RECENT_ACTIVITY} />
          </div>
        </div>
      </section>
    </div>
  );
}
