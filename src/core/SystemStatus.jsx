import React from "react";

export default function SystemStatus() {
  // greeting
  const hour = new Date().getHours();
  const time =
    hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";

  // systems
  const systems = [
    { name: "Cipher", status: "ONLINE" },
    { name: "Zuri",   status: "ACTIVE" },
    { name: "Oris",   status: "STANDBY" },
    { name: "Vern",   status: "OFFLINE" },
  ];

  const statusColor = (s) =>
    s === "ONLINE"  ? "text-emerald-400" :
    s === "ACTIVE"  ? "text-cyan-400"    :
    s === "STANDBY" ? "text-amber-400"   :
                      "text-rose-400";

  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0b0f] text-cyan-300 transition-all duration-1000 animate-fade-in overflow-hidden">
    
    {/* Glow + overlay */}
    <div className="glow-bg animate-pulse" />

    {/* Hero */}
    <section className="text-center z-10 space-y-2 animate-fade-in">
        <div className="flex items-center gap-2 mb-4 animate-fade-in">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse-soft"></div>
          <span className="text-zinc-400 text-sm tracking-widest uppercase text-glow">HAVEN OS</span>
        </div>

      <h1 className="text-4x1 md:text-5x1 font-extrabold tracking-tight bg-gradient-to-r from-sky-400 to-cyan-500 bg-clip-text text-transparent animate-fade-in-delay">
        Good {time}, Jeremiah
      </h1>

      <p className="text-sm text-zinc-400 mt-3 animate-fade-in-delay tracking-widest uppercase">
        Haven OS boot complete • systems operational.
      </p>
    </section>

    {/* Cards */}
    <section className="grid grid-cols-2 gap-6 mt-12 z-10">
      {systems.map((sys) => (
        <div
          key={sys.name}
          className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-md"
        >
          <h2 className="text-2xl font-semibold mb-2">{sys.name}</h2>
          <p className={`font-mono text-sm ${statusColor(sys.status)}`}>
            {sys.status.toUpperCase()}
          </p>
        </div>
      ))}
    </section>
  </div>
);
};
