import { ChevronRight } from "lucide-react";
import GameCard from "./GameCard.jsx";

export default function GameGrid({ games, onSelect }) {
  return <section className="games-section" id="juegos">
    <div className="section-heading games-heading">
      <div><span className="eyebrow">OCHO FORMAS DE DIVERTIRSE</span><h2>Elige vuestro próximo juego</h2></div>
      <span className="games-hint">SELECCIONA PARA JUGAR <ChevronRight size={14} /></span>
    </div>
    <div className="game-grid">
      {games.map((game, index) => <GameCard key={game.id} game={game} index={index} onClick={() => onSelect(game.id)} />)}
    </div>
  </section>;
}
