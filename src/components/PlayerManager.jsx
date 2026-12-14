import { Plus, Users } from "lucide-react";
import { useState } from "react";

export default function PlayerManager({ players, scores, onAdd, onRemove }) {
  const [name, setName] = useState("");
  function submit(e) {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    onAdd(clean);
    setName("");
  }
  return <section className="panel players-panel">
    <div className="section-heading">
      <div><span className="eyebrow">PRIMERO, LOS PROTAGONISTAS</span><h2>La familia juega</h2></div>
      <span className="count-badge">{players.length} inscritos</span>
    </div>
    <form className="add-player" onSubmit={submit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre del jugador..." aria-label="Nombre del jugador" />
      <button type="submit" disabled={!name.trim()}><Plus size={17} /> Añadir</button>
    </form>
    {players.length ? <div className="player-list">
      {players.map(player => <div className="player-chip" key={player}>
        <span className="player-avatar">{player.charAt(0).toUpperCase()}</span>
        <span>{player}</span><b>{scores[player] || 0} pts</b>
        <button onClick={() => onRemove(player)} aria-label={`Eliminar ${player}`}>×</button>
      </div>)}
    </div> : <div className="empty-players"><Users size={20} /><span>Añadid a todos los que vais a jugar. ¡Cuantos más, mejor!</span></div>}
    <p className="microcopy">Los nombres y puntos se guardan automáticamente en este dispositivo.</p>
  </section>;
}
