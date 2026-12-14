import { Play, Sparkles } from "lucide-react";

export default function Hero({ onExplore }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14} /> UNA NOCHE PARA RECORDAR</div>
        <h1>La magia está<br /><em>en estar juntos.</em></h1>
        <p>Risas, recuerdos y un poquito de competición. Que empiece nuestra Navidad.</p>
        <button className="primary-btn" onClick={onExplore}><Play size={16} fill="currentColor" /> Explorar los juegos</button>
        <div className="hero-note">✳ ✧ ✳ &nbsp; HECHO PARA COMPARTIR</div>
      </div>
      <div className="hero-art" aria-label="Árbol de Navidad decorado">
        <div className="halo" />
        <div className="tree-star">✦</div>
        <div className="tree tree-a" /><div className="tree tree-b" /><div className="tree tree-c" />
        <div className="tree-trunk" />
        <span className="ornament o1" /><span className="ornament o2" /><span className="ornament o3" /><span className="ornament o4" />
        <span className="gift gift-a">✧</span><span className="gift gift-b">✦</span>
        <div className="art-caption">MERRY & BRIGHT <span>✦</span></div>
      </div>
    </section>
  );
}
