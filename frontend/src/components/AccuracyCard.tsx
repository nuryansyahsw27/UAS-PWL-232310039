interface Props {
  accuracy: any;
}

export default function AccuracyCard({ accuracy }: Props) {
  return (
    <div className="h-full bg-slate-900/80 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 shadow-lg shadow-cyan-500/5">
      <h2 className="text-lg font-semibold mb-4">Model Accuracy</h2>
      <div className="flex flex-col justify-center items-center h-[170px]">
        <div className="text-6xl font-bold text-cyan-400">
          {accuracy?.accuracy ?? 0}%
        </div>
        <div className="mt-3 text-slate-500">Random Forest Model</div>
      </div>
    </div>
  );
}