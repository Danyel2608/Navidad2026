import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { DARES, TRUTHS } from "../data/games.js";

export default function TruthOrDare() {
  const [mode, setMode] = useState("truth");
  const [round, setRound] = useState(0);
  const [prompt, setPrompt] = useState("");
  function reveal(nextMode = mode) {
    const list = nextMode === "truth" ? TRUTHS : DARES;
    setPrompt(list[round % list.length]);
  }
  return <>
    <div className="round-label">TURNO {round + 1} · VERDAD O RETO</div>
    <div className="truth-switch">
      <button className={mode === "truth" ? "selected" : ""} onClick={() => { setMode("truth"); setPrompt(""); }}>Verdad</button>
      <button className={mode === "dare" ? "selected" : ""} onClick={() => { setMode("dare"); setPrompt(""); }}>Reto</button>
    </div>
    <div className="big-prompt">{mode === "truth" ? "✧" : "⚡"}</div>
    <h2 className="center-question">{prompt || "¿Te atreves a descubrirlo?"}</h2>
    <div className="play-controls centered">
      <button className="primary-btn" onClick={() => reveal()}>Revelar {mode === "truth" ? "verdad" : "reto"}</button>
      <button className="secondary-btn" onClick={() => { setRound(r => r + 1); setPrompt(""); }}>Siguiente turno <ChevronRight size={16} /></button>
    </div>
  </>;
}
