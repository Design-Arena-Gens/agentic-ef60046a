import { ProductPerformance } from "@/types/analyze";

type Props = {
  products: ProductPerformance[];
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export default function ProductRevenue({ products }: Props) {
  if (products.length === 0) {
    return (
      <section className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
        <h3 className="text-lg font-semibold text-white">Product Revenue</h3>
        <p className="mt-2 text-sm text-slate-400">
          Kick off the agent and we’ll break down which offers and affiliates are working.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">Product Revenue</h3>
      <p className="mt-2 text-sm text-slate-400">
        Double down on the offers delivering the highest revenue and repeat buyers.
      </p>
      <div className="mt-4 space-y-4">
        {products.map((product) => (
          <div
            key={product.product}
            className="rounded-xl border border-white/5 bg-white/5 p-4 text-sm text-slate-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-medium text-white">{product.product}</p>
                <p className="text-xs text-slate-400">
                  {product.orders} orders · {product.repeatBuyers} repeat buyers
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-secondary">
                  {formatCurrency(product.totalRevenue)}
                </p>
                <p className="text-xs text-slate-400">
                  {product.topAffiliate ? `Top affiliate: ${product.topAffiliate}` : "No affiliates"}
                </p>
              </div>
            </div>
            {product.countries.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
                {product.countries.map((country) => (
                  <span key={country} className="rounded-full bg-secondary/10 px-3 py-1">
                    {country}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
