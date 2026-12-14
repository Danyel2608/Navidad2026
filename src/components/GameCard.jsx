import { ChevronRight } from "lucide-react";

export default function GameCard({ game, index, onClick }) {
  return <button className={`game-card ${game.color}`} onClick={onClick}>
    <div className="game-card-top"><span className="game-symbol">{game.icon}</span><span className="game-index">0{index + 1}</span></div>
    <h3>{game.title}</h3>
    <p>{game.subtitle}</p>
    <div className="game-card-bottom"><span>{game.count}</span><span className="arrow-circle"><ChevronRight size={16} /></span></div>
  </button>;
}
