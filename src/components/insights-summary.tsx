import { AnalyzeResponse } from "@/types/analyze";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

const formatPercent = (value: number) => `${(value * 100).toFixed(1)}%`;

type Props = {
  response: AnalyzeResponse;
};

const Stat = ({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) => (
  <div
    className={cn(
      "rounded-lg border border-white/10 p-4",
      emphasis ? "bg-primary/10 text-primary-foreground" : "bg-slate-900/60 text-slate-200"
    )}
  >
    <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
  </div>
);

export default function InsightsSummary({ response }: Props) {
  const { insights, agent } = response;
  const mostValuableCustomer = insights.topCustomers[0];

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr,3fr]">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-secondary/20 bg-gradient-to-br from-secondary/20 to-primary/10 p-6">
        <div className="flex flex-col gap-2">
          <span className="w-fit rounded-full bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
            Agent verdict
          </span>
          <h2 className="text-2xl font-semibold text-white lg:text-3xl">{agent.headline}</h2>
        </div>
        <ul className="grid gap-2 text-sm text-slate-200">
          {agent.keyTakeaways.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-secondary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="text-xs text-slate-500">
          {insights.usingSampleData
            ? "No live API data returned. Showing intelligence on the sample growth dataset so you can test drive the agent."
            : "Connected to live Digistore24 data. Refresh whenever you need an updated pulse."}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Stat label="Revenue" value={formatCurrency(insights.totalRevenue)} emphasis />
        <Stat label="Orders" value={insights.totalOrders.toString()} />
        <Stat label="Avg Order Value" value={formatCurrency(insights.avgOrderValue)} />
        <Stat label="Repeat Buyer Rate" value={formatPercent(insights.repeatBuyerRate)} />
        {mostValuableCustomer && (
          <Stat
            label="Top Customer"
            value={`${mostValuableCustomer.customerName} · ${formatCurrency(
              mostValuableCustomer.totalRevenue
            )}`}
          />
        )}
      </div>
    </section>
  );
}
