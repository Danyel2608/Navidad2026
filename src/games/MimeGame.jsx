import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { MIME_PROMPTS } from "../data/games.js";

export default function MimeGame() {
  const [round, setRound] = useState(0);
  const [show, setShow] = useState(false);
  return <>
    <div className="round-label">RETO {round + 1} · MÍMICA</div>
    <div className="big-prompt">🎭</div>
    <h2 className="center-question">{show ? MIME_PROMPTS[round % MIME_PROMPTS.length] : "¿Preparados para interpretar?"}</h2>
    <p className="center-sub">{show ? "¡Tienes 30 segundos! No puedes hablar ni hacer sonidos." : "Pulsa para descubrir qué tienes que representar."}</p>
    <div className="play-controls centered"><button className="primary-btn" onClick={() => { if (show) setRound(r => r + 1); setShow(!show); }}>{show ? "Siguiente reto" : "Revelar mi reto"} <ChevronRight size={16} /></button></div>
  </>;
}
