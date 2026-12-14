import { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { MEMORY_QUESTIONS } from "../data/games.js";

export default function MemoriesGame() {
  const [round, setRound] = useState(0);
  const [custom, setCustom] = useState("");
  const [extra, setExtra] = useState([]);
  const questions = [...MEMORY_QUESTIONS, ...extra];
  return <>
    <div className="round-label">RECUERDO {round + 1} · NUESTRA HISTORIA</div>
    <div className="big-prompt">❋</div>
    <h2 className="center-question">{questions[round % questions.length]}</h2>
    <p className="center-sub">Dejad que alguien comparta su historia. Los mejores recuerdos no tienen respuesta incorrecta.</p>
    <form className="custom-memory" onSubmit={e => { e.preventDefault(); if (custom.trim()) { setExtra([...extra, custom.trim()]); setCustom(""); } }}>
      <input value={custom} onChange={e => setCustom(e.target.value)} placeholder="Añadir una pregunta vuestra..." />
      <button type="submit" aria-label="Añadir pregunta"><Plus size={16} /></button>
    </form>
    <div className="play-controls centered"><button className="primary-btn" onClick={() => setRound(r => r + 1)}>Siguiente recuerdo <ChevronRight size={16} /></button></div>
  </>;
}
