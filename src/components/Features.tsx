const features = [
  {
    title: "3D Human Visualization",
    desc: "Interact with organs using a real-time 3D body model.",
  },
  {
    title: "AI Health Analysis",
    desc: "AI-generated insights based on selected organs.",
  },
  {
    title: "Medical Dashboard",
    desc: "Clean, clinical UI inspired by modern healthcare systems.",
  },
];

export default function Features() {
  return (
    <section className="px-20 py-24 text-white bg-slate-950">
      <h2 className="text-3xl font-bold text-center mb-16">
        Why <span className="text-cyan-400">Cent AI</span>?
      </h2>

      <div className="grid grid-cols-3 gap-10">
        {features.map((f) => (
          <div
            key={f.title}
            className="p-8 bg-slate-900 rounded-2xl border border-slate-800"
          >
            <h3 className="text-xl font-semibold text-cyan-400">
              {f.title}
            </h3>
            <p className="mt-4 text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
