import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [lines, setLines] = useState([]);
  const messages = [
    ">>> Initializing Haven OS...",
    ">>> Linking to Atlas Systems...",
    ">>> Connection secure.",
    "System online — Welcome."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLines((prev) => [...prev, messages[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="boot-screen">
      <div className="glow-orb"></div>
      <div className="terminal-box">
        {lines.map((line, index) => (
          <p key={index} className="boot-line">{line}</p>
        ))}

        {lines.length === messages.length && (
          <div className="main-section fade-in">
            <h1 className="title">Jeremiah McClure</h1>
            <p className="sub">Powered by Atlas Systems</p>
            <p className="version">Haven OS — Public Demo v1.1</p>

            <div className="links">
              <a href="https://www.instagram.com/mindofjeremiah/" target="_blank">Instagram</a>
              <a href="mailto:jeremiahmcclure27@gmail.com">Email</a>
              <a href="https://github.com/jeremiahmcclure27-create" target="_blank">Projects</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;


