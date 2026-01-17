export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 text-white">
      <h1 className="text-2xl font-bold text-cyan-400">Cent AI</h1>

      <div className="space-x-6 text-sm">
        <button className="hover:text-cyan-400">Features</button>
        <button className="hover:text-cyan-400">How it works</button>
        <button className="hover:text-cyan-400">About</button>
        <button className="px-4 py-2 bg-cyan-500 text-black rounded-lg">
          Dashboard
        </button>
      </div>
    </nav>
  );
}
