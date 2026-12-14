import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { LIKELY_QUESTIONS } from "../data/games.js";

export default function WhoIsMostLikely({ players, onAward }) {
  const [round, setRound] = useState(0);
  const [chosen, setChosen] = useState("");
  const [revealed, setRevealed] = useState(false);
  const question = LIKELY_QUESTIONS[round % LIKELY_QUESTIONS.length];
  return <>
    <div className="round-label">RONDA {round + 1} · VOTACIÓN FAMILIAR</div>
    <div className="big-prompt">♡</div>
    <h2 className="center-question">{question}</h2>
    <p className="center-sub">Elegid a la persona que mejor encaje con la pregunta.</p>
    <div className="vote-grid">{players.map(p => <button key={p} className={`vote-person ${chosen === p ? "chosen" : ""}`} onClick={() => { setChosen(p); setRevealed(false); }}>
      <span>{p.charAt(0).toUpperCase()}</span>{p}
    </button>)}</div>
    {revealed && <div className="explanation">¡La familia ha elegido a {chosen}!</div>}
    <div className="play-controls centered">
      <button className="secondary-btn" disabled={!chosen} onClick={() => setRevealed(true)}>Revelar votación</button>
      <button className="primary-btn" disabled={!revealed} onClick={() => { onAward(chosen, 1); setRound(r => r + 1); setChosen(""); setRevealed(false); }}>Dar punto y seguir <ChevronRight size={16} /></button>
    </div>
  </>;
}
