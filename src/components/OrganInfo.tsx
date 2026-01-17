const organData: Record<string, string> = {
  Heart: "Pumps blood throughout the body and supplies oxygen.",
  Brain: "Controls thoughts, memory, emotions, and movement.",
  Liver: "Detoxifies blood and helps in digestion.",
  Lung: "Responsible for oxygen and carbon dioxide exchange.",
};

export default function OrganInfo({ organ }: { organ: string | null }) {
  return (
    <div className="p-6 h-full">
      <h2 className="text-xl font-bold text-cyan-400">Cent AI Analysis</h2>

      {organ ? (
        <>
          <h3 className="mt-4 text-lg font-semibold">{organ}</h3>
          <p className="mt-2 text-slate-300">
            {organData[organ] || "AI analysis coming soon..."}
          </p>
        </>
      ) : (
        <p className="mt-6 text-slate-400">
          Click an organ to view AI insights
        </p>
      )}
    </div>
  );
}
