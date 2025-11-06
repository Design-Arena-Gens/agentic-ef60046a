"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { AnalyzeResponse } from "@/types/analyze";
import InsightsSummary from "@/components/insights-summary";
import TopCustomers from "@/components/top-customers";
import ProductRevenue from "@/components/product-revenue";
import AffiliateLeaderboard from "@/components/affiliate-leaderboard";
import AgentPlaybook from "@/components/agent-playbook";
import { cn } from "@/lib/utils";

type FormState = {
  apiKey: string;
  vendor: string;
  days: number;
};

const defaultForm: FormState = {
  apiKey: "demo-sample-key",
  vendor: "",
  days: 30
};

export default function Dashboard() {
  const [form, setForm] = useState<FormState>(defaultForm);

  const mutation = useMutation<AnalyzeResponse, Error, FormState>({
    mutationFn: async (payload) => {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Failed to analyze data");
      }

      return response.json();
    }
  });

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  const loading = mutation.isPending;
  const response = mutation.data;

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-primary-foreground sm:text-4xl">
            Digistore24 Growth Agent
          </h1>
          <p className="text-slate-300 sm:text-lg">
            Autonomously scan your Digistore24 account, surface your most valuable buyers and deploy
            affiliate-ready growth campaigns in seconds.
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          className="grid gap-4 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[2fr,1fr,auto]"
        >
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-400">API Key</span>
            <input
              required
              value={form.apiKey}
              onChange={(event) => setForm((prev) => ({ ...prev, apiKey: event.target.value }))}
              type="password"
              placeholder="Paste your Digistore24 API key"
              className="rounded-md border border-white/20 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-400">Vendor (optional)</span>
            <input
              value={form.vendor}
              onChange={(event) => setForm((prev) => ({ ...prev, vendor: event.target.value }))}
              type="text"
              placeholder="Vendor username or leave blank"
              className="rounded-md border border-white/20 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </label>
          <div className="flex items-end gap-3">
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wide text-slate-400">Days</span>
              <input
                min={7}
                max={90}
                type="number"
                value={form.days}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, days: Number(event.target.value) }))
                }
                className="w-24 rounded-md border border-white/20 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-secondary/60",
                loading && "opacity-60"
              )}
            >
              {loading ? "Analyzing..." : "Run Agent"}
            </button>
          </div>
        </form>
        <p className="text-sm text-slate-500">
          Tip: You can ship this dashboard to Vercel and schedule cron jobs to push insights to Slack
          or email.
        </p>
      </header>

      <AnimatePresence>
        {mutation.isError && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200"
          >
            Failed to run agent. {mutation.error.message}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {response && (
          <motion.section
            key={response.timestamp}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="flex flex-col gap-8"
          >
            <InsightsSummary response={response} />
            <div className="grid gap-6 lg:grid-cols-2">
              <TopCustomers customers={response.insights.topCustomers} />
              <ProductRevenue products={response.insights.productPerformance} />
            </div>
            <AffiliateLeaderboard affiliates={response.insights.affiliatePerformance} />
            <AgentPlaybook agent={response.agent} usingSampleData={response.insights.usingSampleData} />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
