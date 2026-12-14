import { useState } from "react";
import { ChevronRight, Music2 } from "lucide-react";
import { SONG_QUESTIONS } from "../data/games.js";

export default function SongGame() {
  const [round, setRound] = useState(0);
  const [show, setShow] = useState(false);
  const item = SONG_QUESTIONS[round % SONG_QUESTIONS.length];
  return <>
    <div className="round-label">CANCIÓN {round + 1} · OÍDO MUSICAL</div>
    <div className="big-prompt"><Music2 size={38} /></div>
    <h2 className="center-question">{item.question}</h2>
    {show && <div className="answer-reveal">♫ {item.answer}</div>}
    <p className="center-sub">Cantad o tararead la respuesta. Podéis reproducir un fragmento desde otro dispositivo.</p>
    <div className="play-controls centered">
      <button className="secondary-btn" onClick={() => setShow(!show)}>{show ? "Ocultar respuesta" : "Mostrar respuesta"}</button>
      <button className="primary-btn" onClick={() => { setRound(r => r + 1); setShow(false); }}>Siguiente <ChevronRight size={16} /></button>
    </div>
  </>;
}
