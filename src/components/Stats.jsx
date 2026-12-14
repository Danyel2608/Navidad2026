import { Gamepad2, Star, Trophy, Users } from "lucide-react";

export default function Stats({ playerCount, totalPoints, leader }) {
  const stats = [
    { icon: Users, value: playerCount, label: "JUGADORES" },
    { icon: Gamepad2, value: "08", label: "JUEGOS" },
    { icon: Trophy, value: totalPoints, label: "PUNTOS EN JUEGO" },
    { icon: Star, value: leader || "—", label: leader ? "VA EN CABEZA" : "AÚN SIN GANADOR" }
  ];
  return <section className="stats-row">
    {stats.map(({ icon: Icon, value, label }) => <div className="stat" key={label}>
      <Icon /><div><strong>{value}</strong><span>{label}</span></div>
    </div>)}
  </section>;
}
