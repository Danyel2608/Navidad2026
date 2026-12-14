import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { EMOJI_MOVIES } from "../data/games.js";

export default function EmojiMovieGame() {
  const [round, setRound] = useState(0);
  const [show, setShow] = useState(false);
  const item = EMOJI_MOVIES[round % EMOJI_MOVIES.length];
  return <>
    <div className="round-label">ADIVINANZA {round + 1} · CINE EN EMOJIS</div>
    <div className="emoji-clue">{item.emojis}</div>
    <h2 className="center-question">¿Qué película es?</h2>
    {show && <div className="answer-reveal">{item.answer}</div>}
    <div className="play-controls centered">
      <button className="secondary-btn" onClick={() => setShow(!show)}>{show ? "Ocultar" : "Ver solución"}</button>
      <button className="primary-btn" onClick={() => { setRound(r => r + 1); setShow(false); }}>Siguiente <ChevronRight size={16} /></button>
    </div>
  </>;
}
