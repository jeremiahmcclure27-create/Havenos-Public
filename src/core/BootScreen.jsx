import React, { useEffect, useState } from "react";

export default function BootScreen({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const sequence = [
      { text: "Wake protocol initiated...", delay: 1000 },
      { text: "Hello Jeremiah.", delay: 2000 },
      { text: "Reconnecting with Haven OS...", delay: 2000 },
      { text: "All systems online. Environment secure.", delay: 1500 },
      { text: "Welcome back to Haven OS.", delay: 1500 },
    ];

    let total = 0;
    sequence.forEach((step, i) => {
      setTimeout(() => setStage(i + 1), total + step.delay);
      total += step.delay;
    });

    // Fade and complete
    setTimeout(() => setFadeOut(true), total + 800);
    setTimeout(() => onComplete(), total + 2000);
  }, [onComplete]);

  return (
    <div
      className={`flex flex-col items-center justify-center h-screen bg-black text-cyan-400 font-mono text-center transition-opacity duration-[1500ms] ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,212,255,0.15),transparent_70%)] blur-[100px] animate-[glowPulse_6s_ease-in-out_infinite]" />
      </div>

      <div className="space-y-2 z-10 animate-fade-in">
        {Array(stage)
          .fill(0)
          .map((_, i) => (
            <p key={i} className="opacity-90">
              {[
                "Wake protocol initiated...",
                "Hello Jeremiah.",
                "Reconnecting with Haven OS...",
                "All systems online. Environment secure.",
                "Welcome back to Haven OS.",
              ][i]}
            </p>
          ))}
      </div>
    </div>
  );
}
