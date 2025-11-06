import { AggregatedCustomer } from "@/types/analyze";

type Props = {
  customers: AggregatedCustomer[];
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export default function TopCustomers({ customers }: Props) {
  if (customers.length === 0) {
    return (
      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
        <h3 className="text-lg font-semibold text-white">Top Buyers</h3>
        <p className="mt-2 text-sm text-slate-400">
          Run the agent to populate your highest value customers and the patterns they follow.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">Top Buyers</h3>
      <p className="mt-2 text-sm text-slate-400">
        Prioritize these customers for white-glove retention and premium upsells.
      </p>
      <ul className="mt-4 space-y-4">
        {customers.map((customer, index) => (
          <li
            key={customer.customerEmail}
            className="rounded-xl border border-white/5 bg-white/5 p-4 text-sm text-slate-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
                  #{index + 1}
                </span>
                <p className="text-base font-medium text-white">{customer.customerName}</p>
                <p className="text-xs text-slate-400">{customer.customerEmail}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-secondary">
                  {formatCurrency(customer.totalRevenue)}
                </p>
                <p className="text-xs text-slate-500">{customer.orders} orders</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
              {customer.favoriteProducts.map((product) => (
                <span key={product} className="rounded-full bg-secondary/10 px-3 py-1">
                  {product}
                </span>
              ))}
            </div>
            {customer.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-400">
                {customer.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-800 px-2 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
