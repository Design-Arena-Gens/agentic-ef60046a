import { AffiliatePerformance } from "@/types/analyze";

type Props = {
  affiliates: AffiliatePerformance[];
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export default function AffiliateLeaderboard({ affiliates }: Props) {
  if (affiliates.length === 0) {
    return (
      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
        <h3 className="text-lg font-semibold text-white">Affiliate Leaderboard</h3>
        <p className="mt-2 text-sm text-slate-400">
          Once the agent pulls your numbers, you’ll see which partners deserve instant attention.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">Affiliate Leaderboard</h3>
      <p className="mt-2 text-sm text-slate-400">
        Hand your best partners fresh assets and contests to accelerate their campaigns.
      </p>
      <div className="mt-4 overflow-hidden rounded-xl border border-white/5">
        <table className="min-w-full divide-y divide-white/10 text-sm text-slate-200">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Affiliate</th>
              <th className="px-4 py-3 text-left font-medium">Revenue</th>
              <th className="px-4 py-3 text-left font-medium">Orders</th>
              <th className="px-4 py-3 text-left font-medium">Products</th>
              <th className="px-4 py-3 text-left font-medium">Top Customers</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {affiliates.map((affiliate) => (
              <tr key={affiliate.affiliate} className="bg-black/20">
                <td className="px-4 py-3 font-medium text-white">@{affiliate.affiliate}</td>
                <td className="px-4 py-3 text-secondary">
                  {formatCurrency(affiliate.totalRevenue)}
                </td>
                <td className="px-4 py-3">{affiliate.orders}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1 text-xs text-slate-300">
                    {affiliate.primaryProducts.map((product) => (
                      <span key={product} className="rounded-full bg-secondary/10 px-2 py-0.5">
                        {product}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-slate-300">
                  {affiliate.topCustomers.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
