import { useState } from "react";
import BodyScene from "../components/BodyScene";
import OrganInfo from "../components/OrganInfo";

export default function Dashboard() {
  const [selectedOrgan, setSelectedOrgan] = useState<string | null>(null);

  return (
    <div className="h-screen grid grid-cols-12 bg-black text-white">
      
      {/* LEFT – 3D VIEW */}
      <div className="col-span-8 relative">
        <BodyScene onSelect={setSelectedOrgan} />
      </div>

      {/* RIGHT – AI PANEL */}
      <div className="col-span-4 border-l border-slate-800">
        <OrganInfo organ={selectedOrgan} />
      </div>

    </div>
  );
}
