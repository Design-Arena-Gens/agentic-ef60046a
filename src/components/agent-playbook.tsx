import { AgentResponse } from "@/lib/agent";

type Props = {
  agent: AgentResponse;
  usingSampleData: boolean;
};

export default function AgentPlaybook({ agent, usingSampleData }: Props) {
  return (
    <section className="rounded-2xl border border-secondary/20 bg-gradient-to-br from-slate-900/80 via-slate-900/70 to-primary/10 p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-white">Agent Action Playbook</h3>
        <p className="text-sm text-slate-300">
          Your autonomous campaign director distilled the data into a laser-focused execution plan.
        </p>
        {usingSampleData && (
          <p className="text-xs text-yellow-400">
            Using sandbox dataset — connect your API key to generate a live plan from your account.
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {agent.actionPlan.map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-black/30 p-4">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-base font-semibold text-white">{item.title}</h4>
                <span className="rounded-full bg-secondary/20 px-3 py-1 text-xs uppercase tracking-wide text-secondary">
                  {item.priority}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-slate-400">
                Impact: {item.impact}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {item.nextSteps.map((step) => (
                  <li key={step} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {agent.campaigns.map((campaign) => (
            <div key={campaign.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <h4 className="text-base font-semibold text-white">{campaign.name}</h4>
              <p className="mt-2 text-sm text-slate-300">{campaign.objective}</p>
              <div className="mt-3 text-xs text-slate-400">
                <p>
                  <span className="font-semibold text-slate-200">Audience: </span>
                  {campaign.audience}
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-slate-200">Messaging: </span>
                  {campaign.messaging}
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-slate-200">Timeline: </span>
                  {campaign.timeline}
                </p>
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Assets
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-200">
                  {campaign.assets.map((asset) => (
                    <span key={asset} className="rounded-full bg-secondary/10 px-3 py-1">
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">KPIs</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-200">
                  {campaign.kpis.map((kpi) => (
                    <span key={kpi} className="rounded-full bg-primary/20 px-3 py-1">
                      {kpi}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
