import { ChevronRight, Home, Trophy, Users } from "lucide-react";
import TriviaGame from "../games/TriviaGame.jsx";
import WhoIsMostLikely from "../games/WhoIsMostLikely.jsx";
import MimeGame from "../games/MimeGame.jsx";
import SongGame from "../games/SongGame.jsx";
import MemoriesGame from "../games/MemoriesGame.jsx";
import EmojiMovieGame from "../games/EmojiMovieGame.jsx";
import TruthOrDare from "../games/TruthOrDare.jsx";
import RouletteGame from "../games/RouletteGame.jsx";

const GAME_COMPONENTS = {
  trivia: TriviaGame, likely: WhoIsMostLikely, mime: MimeGame, song: SongGame,
  memories: MemoriesGame, emoji: EmojiMovieGame, truth: TruthOrDare, roulette: RouletteGame
};

export default function GameScreen({ game, players, ranking, scores, onHome, onAward }) {
  const Game = GAME_COMPONENTS[game.id];
  return <main className="game-screen">
    <button className="back-link" onClick={onHome}><Home size={15} /> Volver al menú</button>
    <div className="game-header">
      <div><span className="eyebrow">MODO JUEGO · NAVIDAD EN FAMILIA</span><h1>{game.title}</h1><p>{game.subtitle}</p></div>
      <div className="game-score"><Trophy size={18} /><span>{Object.values(scores).reduce((a, b) => a + b, 0)}<small>puntos totales</small></span></div>
    </div>
    <div className="play-layout">
      <section className="play-card"><Game players={players} onAward={onAward} /></section>
      <aside className="side-panel">
        <div className="side-title"><Trophy size={17} /> MARCADOR EN DIRECTO</div>
        {ranking.length ? ranking.map((player, i) => <div className="side-rank" key={player}>
          <span>{i + 1}</span><b>{player}</b><strong>{scores[player] || 0}</strong>
        </div>) : <p className="microcopy">Aún no hay jugadores.</p>}
        <div className="side-divider" />
        <div className="side-title"><Users size={17} /> SUMAR PUNTOS</div>
        <p className="microcopy">Asigna puntos a cualquier jugador.</p>
        {players.map(player => <div className="award-row" key={player}>
          <span>{player}</span><button onClick={() => onAward(player, 1)}>+1</button><button onClick={() => onAward(player, 2)}>+2</button>
        </div>)}
        <div className="side-divider" />
        <div className="side-tip"><span>✦</span><span><b>Consejo de anfitrión</b>Conectad el ordenador a la tele y dejad que todos participen desde el sofá.</span></div>
      </aside>
    </div>
  </main>;
}
