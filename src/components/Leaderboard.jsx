import { Crown, Trophy } from "lucide-react";

export default function Leaderboard({ ranking, scores }) {
  return <section className="panel ranking-panel">
    <div className="section-heading">
      <div><span className="eyebrow">EL MARCADOR</span><h2>Clasificación</h2></div>
      <Trophy className="heading-icon" />
    </div>
    {ranking.length ? <div className="ranking-list">
      {ranking.map((player, index) => <div className="rank-row" key={player}>
        <span className={`rank-number ${index === 0 ? "first" : ""}`}>
          {index === 0 ? <Crown size={15} /> : String(index + 1).padStart(2, "0")}
        </span>
        <span className="rank-name">{player}</span>
        <strong>{scores[player] || 0}<small> pts</small></strong>
      </div>)}
    </div> : <div className="empty-ranking">El marcador aparecerá aquí cuando añadáis jugadores.</div>}
  </section>;
}
