import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { ROULETTE_TASKS } from "../data/games.js";

export default function RouletteGame() {
  const [task, setTask] = useState("");
  function spin() {
    const next = ROULETTE_TASKS[Math.floor(Math.random() * ROULETTE_TASKS.length)];
    setTask(next);
  }
  return <>
    <div className="round-label">AZAR NAVIDEÑO · RULETA DE RETOS</div>
    <div className={`roulette-wheel ${task ? "spun" : ""}`}><span>✦</span><small>GIRA</small></div>
    <h2 className="center-question">{task || "¿Qué reto os tocará?"}</h2>
    <p className="center-sub">{task ? "¡Que empiece el espectáculo!" : "Pulsa el botón para descubrir el reto al azar."}</p>
    <div className="play-controls centered">
      <button className="primary-btn" onClick={spin}><RotateCcw size={16} /> Girar la ruleta</button>
      <button className="secondary-btn" onClick={() => setTask("")}>Reiniciar</button>
    </div>
  </>;
}
