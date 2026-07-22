interface Props {
  stats: any;
  prediction: any;
}

export default function SummaryCards({ stats, prediction }: Props) {
  return (
    <div className="grid grid-cols-5 gap-6">
      <Card
        title="Records"
        value={stats?.total_records ?? 0}
        color="violet"
      />
      <Card
        title="Avg CPU"
        value={`${stats?.avg_cpu ?? 0}%`}
        color="green"
      />
      <Card
        title="Avg Memory"
        value={`${stats?.avg_memory ?? 0}%`}
        color="amber"
      />
      <Card
        title="Avg Load"
        value={`${stats?.avg_load ?? 0}%`}
        color="cyan"
      />
      <Card
        title="Risk Level"
        value={prediction?.incidentRisk ?? "-"}
        color="red"
      />
    </div>
  );
}

function Card({ title, value, color }: any) {
  const styles: any = {
    violet: {
      border: "border-violet-500/20",
      glow: "shadow-violet-500/10",
      value: "text-violet-400",
    },
    green: {
      border: "border-emerald-500/20",
      glow: "shadow-emerald-500/10",
      value: "text-emerald-400",
    },
    amber: {
      border: "border-amber-500/20",
      glow: "shadow-amber-500/10",
      value: "text-amber-400",
    },
    cyan: {
      border: "border-cyan-500/20",
      glow: "shadow-cyan-500/10",
      value: "text-cyan-400",
    },
    red: {
      border: "border-red-500/20",
      glow: "shadow-red-500/10",
      value: "text-red-400",
    },
  };

  return (
    <div
      className={`
        bg-slate-900/80 backdrop-blur-sm border rounded-2xl p-6 shadow-lg 
        transition-all duration-300 hover:-translate-y-1 
        flex flex-col items-center justify-center text-center
        ${styles[color].border} ${styles[color].glow}
      `}
    >
      <p className="text-xs uppercase tracking-widest text-slate-500">
        {title}
      </p>
      <h2
        className={`mt-2 text-3xl font-bold truncate ${styles[color].value}`}
      >
        {value}
      </h2>
    </div>
  );
}