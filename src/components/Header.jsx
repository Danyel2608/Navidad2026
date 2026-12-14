import { RotateCcw, Snowflake } from "lucide-react";

export default function Header({ onHome, onReset }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={onHome}>
        <span className="brand-mark"><Snowflake size={20} /></span>
        <span>NAVIDAD <i>en familia</i></span>
      </button>
      <div className="top-actions">
        <span className="live-pill"><span /> NOCHE DE JUEGOS</span>
        <button className="icon-btn" title="Reiniciar partida" onClick={onReset}><RotateCcw size={17} /></button>
      </div>
    </header>
  );
}
