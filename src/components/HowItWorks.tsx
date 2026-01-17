export default function HowItWorks() {
  return (
    <section className="px-20 py-24 text-white">
      <h2 className="text-3xl font-bold text-center mb-16">
        How It Works
      </h2>

      <div className="grid grid-cols-3 gap-12 text-center">
        <div>
          <h3 className="text-cyan-400 text-xl font-bold">1</h3>
          <p className="mt-4">Explore the 3D human body</p>
        </div>
        <div>
          <h3 className="text-cyan-400 text-xl font-bold">2</h3>
          <p className="mt-4">Select an organ</p>
        </div>
        <div>
          <h3 className="text-cyan-400 text-xl font-bold">3</h3>
          <p className="mt-4">Receive AI health insights</p>
        </div>
      </div>
    </section>
  );
}
