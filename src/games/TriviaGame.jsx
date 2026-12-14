import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { TRIVIA } from "../data/games.js";

export default function TriviaGame({ players, onAward }) {
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [player, setPlayer] = useState(players[0] || "");
  const q = TRIVIA[round % TRIVIA.length];
  function next() { setRound(r => r + 1); setSelected(null); setRevealed(false); }
  return <>
    <div className="round-label">PREGUNTA {round + 1} · TRIVIAL NAVIDEÑO</div>
    <h2>{q.question}</h2>
    <div className="answer-grid">
      {q.options.map((option, i) => <button key={option} disabled={revealed} onClick={() => setSelected(i)}
        className={`answer-option ${selected === i ? "chosen" : ""} ${revealed && i === q.answer ? "correct" : ""} ${revealed && selected === i && i !== q.answer ? "wrong" : ""}`}>
        <span>{String.fromCharCode(65 + i)}</span>{option}{revealed && i === q.answer && <Check size={18} />}
      </button>)}
    </div>
    {revealed && <div className="explanation">{selected === q.answer ? "¡Respuesta correcta! " : `La respuesta correcta era ${q.options[q.answer]}. `}{q.explanation}</div>}
    {players.length > 0 && <label className="player-select">¿Quién responde?
      <select value={player} onChange={e => setPlayer(e.target.value)}>{players.map(p => <option key={p}>{p}</option>)}</select>
    </label>}
    <div className="play-controls">
      <button className="secondary-btn" disabled={selected === null || revealed} onClick={() => setRevealed(true)}>Comprobar respuesta</button>
      <button className="primary-btn" disabled={!revealed} onClick={() => { if (selected === q.answer && player) onAward(player, 1); next(); }}>Siguiente <ChevronRight size={16} /></button>
    </div>
  </>;
}
