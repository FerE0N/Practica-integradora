
"use client";

import React, { useState, useMemo } from "react";
import { MetricCard, MetricCardProps } from "../components/MetricCard";

// Strictly typed recent transaction interface
interface Transaction {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  amount: string;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  category: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "TX-9021",
    user: {
      name: "Sophia Martinez",
      email: "sophia.m@example.com",
      avatar: "SM",
    },
    amount: "+$1,250.00",
    status: "Completed",
    date: "Just now",
    category: "Pro License",
  },
  {
    id: "TX-9020",
    user: {
      name: "Alex Johnson",
      email: "alex.j@example.com",
      avatar: "AJ",
    },
    amount: "+$320.00",
    status: "Completed",
    date: "10 mins ago",
    category: "Enterprise Plan",
  },
  {
    id: "TX-9019",
    user: {
      name: "Marcus Vance",
      email: "marcus.v@example.com",
      avatar: "MV",
    },
    amount: "+$89.00",
    status: "Pending",
    date: "1 hour ago",
    category: "Developer Monthly",
  },
  {
    id: "TX-9018",
    user: {
      name: "Elena Rostova",
      email: "elena.r@example.com",
      avatar: "ER",
    },
    amount: "-$45.50",
    status: "Failed",
    date: "3 hours ago",
    category: "API Overages",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [timeframe, setTimeframe] = useState<"Today" | "Week" | "Month">("Week");

  // Metrics configurations styled using HSL gradients & custom SVGs
  const metricsData: MetricCardProps[] = useMemo(() => [
    {
      title: "Total Revenue",
      value: timeframe === "Today" ? "$2,430" : timeframe === "Week" ? "$24,890" : "$104,250",
      change: {
        percentage: 12.4,
        timeframe: `vs last ${timeframe.toLowerCase()}`,
        isPositive: true,
      },
      gradient: "blue",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Active Users",
      value: timeframe === "Today" ? "1,240" : timeframe === "Week" ? "14,820" : "58,900",
      change: {
        percentage: 8.2,
        timeframe: `vs last ${timeframe.toLowerCase()}`,
        isPositive: true,
      },
      gradient: "violet",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      title: "Sales Conversion",
      value: timeframe === "Today" ? "4.1%" : timeframe === "Week" ? "3.8%" : "3.5%",
      change: {
        percentage: 2.1,
        timeframe: `vs last ${timeframe.toLowerCase()}`,
        isPositive: true,
      },
      gradient: "emerald",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      title: "Server Latency",
      value: timeframe === "Today" ? "12ms" : timeframe === "Week" ? "18ms" : "24ms",
      change: {
        percentage: 4.8,
        timeframe: `vs last ${timeframe.toLowerCase()}`,
        isPositive: false,
      },
      gradient: "amber",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
  ], [timeframe]);

  // Handle filtering of transaction items
  const filteredTransactions = useMemo(() => {
    return INITIAL_TRANSACTIONS.filter((tx) => {
      const matchesSearch =
        tx.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterStatus === "All" || tx.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterStatus]);

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50 sm:px-6 lg:px-8">
      {/* Decorative background grid and ambient light blobs */}
      <div className="absolute inset-0 -z-50 overflow-hidden">
        <div className="absolute -top-[40%] -left-[20%] h-[80%] w-[80%] rounded-full bg-blue-400/10 blur-[120px] dark:bg-blue-600/5" />
        <div className="absolute -bottom-[40%] -right-[20%] h-[80%] w-[80%] rounded-full bg-violet-400/10 blur-[120px] dark:bg-violet-600/5" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Navigation & Header */}
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-300 dark:to-violet-400">
              Analytics Center
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Welcome back, Eon. Here is what is happening with your apps today.
            </p>
          </div>

          {/* Timeframe selector (Interactive UI State Toggler) */}
          <div className="flex h-10 items-center rounded-xl bg-zinc-200/50 p-1 dark:bg-zinc-800/50 backdrop-blur-md">
            {(["Today", "Week", "Month"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${timeframe === t
                    ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-700 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </header>

        {/* Dynamic Metric Grid */}
        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metricsData.map((metric, idx) => (
            <MetricCard key={idx} {...metric} />
          ))}
        </section>

        {/* Recent Transactions List with Search & Filtering controls */}
        <section className="mt-12 rounded-2xl border border-zinc-200 bg-white/50 p-6 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                Recent Activities
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                A granular list of operational system tasks and transaction histories.
              </p>
            </div>

            {/* Interactive Inputs */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search activity..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-full rounded-xl border border-zinc-200 bg-white px-3 pl-8 text-xs outline-none transition-all focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-zinc-700 sm:w-56"
                />
                <svg
                  className="absolute top-2.5 left-2.5 h-4 w-4 text-zinc-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="h-9 rounded-xl border border-zinc-200 bg-white px-3 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>

          {/* Table display */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-400">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Activity Category</th>
                  <th className="py-3 px-4">Transaction ID</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors duration-150"
                    >
                      <td className="py-3.5 px-4 flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 font-bold text-white shadow-sm">
                          {tx.user.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-zinc-950 dark:text-white">
                            {tx.user.name}
                          </p>
                          <p className="text-[10px] text-zinc-400">
                            {tx.user.email}
                          </p>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300">
                        {tx.category}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-zinc-400">
                        {tx.id}
                      </td>
                      <td className="py-3.5 px-4 text-zinc-500 dark:text-zinc-400">
                        {tx.date}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right font-semibold ${tx.amount.startsWith("+")
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-zinc-600 dark:text-zinc-300"
                          }`}
                      >
                        {tx.amount}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${tx.status === "Completed"
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : tx.status === "Pending"
                                ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                                : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
                            }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-8 text-center text-zinc-400 dark:text-zinc-500"
                    >
                      No matching actions or transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
