import Hero3DPreview from "./Hero3DPreview";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12"> 
      
      {/* LEFT – TEXT */}
      <div>
        <h1 className="text-5xl font-bold leading-tight">
          AI-Powered <span className="text-cyan-400">Human Health</span><br />
          Diagnostics Platform
        </h1>

        <p className="mt-6 max-w-xl text-slate-300">
          Cent AI combines artificial intelligence and 3D human visualization
          to analyze organs, detect risks, and deliver personalized insights.
        </p>

        <div className="mt-10 flex gap-6">
          <button className="px-6 py-3 bg-cyan-500 text-black rounded-xl">
            Get Started
          </button>
          <button className="px-6 py-3 border border-slate-600 rounded-xl">
            Watch Demo
          </button>
        </div>
      </div>

      {/* RIGHT – 3D PREVIEW */}
      <div className="flex justify-center">
        <Hero3DPreview />
      </div>

    </section>
  );
}
