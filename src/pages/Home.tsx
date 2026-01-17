import BodyScene from "../components/BodyScene";
import OrganInfo from "../components/OrganInfo";
import { useState } from "react";

export default function Home() {
  const [selectedOrgan, setSelectedOrgan] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white">
      
      {/* Header */}
      <header className="py-6 text-center">
        <h1 className="text-4xl font-bold text-cyan-400">Cent AI</h1>
        <p className="text-slate-400 mt-2">
          Human Body Intelligence Visualization
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 3D VIEW BOX */}
        <div className="lg:col-span-2 bg-slate-950 rounded-xl shadow-lg border border-slate-800">
          <div className="w-full h-[650px] relative">
            <BodyScene onSelect={setSelectedOrgan} />
          </div>
        </div>

        {/* INFO PANEL */}
        <div className="bg-slate-950 rounded-xl shadow-lg border border-slate-800">
          <OrganInfo organ={selectedOrgan} />
        </div>

      </main>
    </div>
  );
}
