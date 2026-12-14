import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import PlayerManager from "./components/PlayerManager.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import GameGrid from "./components/GameGrid.jsx";
import GameScreen from "./components/GameScreen.jsx";
import { GAMES } from "./data/games.js";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [players, setPlayers] = useState(() => readStorage("navidad-players", []));
  const [scores, setScores] = useState(() => readStorage("navidad-scores", {}));
  const [activeGame, setActiveGame] = useState(null);

  useEffect(() => localStorage.setItem("navidad-players", JSON.stringify(players)), [players]);
  useEffect(() => localStorage.setItem("navidad-scores", JSON.stringify(scores)), [scores]);

  const ranking = useMemo(
    () => [...players].sort((a, b) => (scores[b] || 0) - (scores[a] || 0)),
    [players, scores]
  );
  const totalPoints = Object.values(scores).reduce((sum, points) => sum + points, 0);

  function addPlayer(name) {
    const exists = players.some(player => player.toLowerCase() === name.toLowerCase());
    if (exists) return;
    setPlayers(current => [...current, name]);
    setScores(current => ({ ...current, [name]: current[name] || 0 }));
  }

  function removePlayer(name) {
    setPlayers(current => current.filter(player => player !== name));
    setScores(current => {
      const updated = { ...current };
      delete updated[name];
      return updated;
    });
  }

  function awardPoints(player, points = 1) {
    if (!player) return;
    setScores(current => ({ ...current, [player]: (current[player] || 0) + points }));
  }

  function resetGame() {
    if (!window.confirm("¿Seguro que quieres borrar jugadores y puntuaciones?")) return;
    setPlayers([]);
    setScores({});
    setActiveGame(null);
  }

  const selectedGame = GAMES.find(game => game.id === activeGame);

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Header onHome={() => setActiveGame(null)} onReset={resetGame} />
    {selectedGame ? <GameScreen
      game={selectedGame}
      players={players}
      ranking={ranking}
      scores={scores}
      onHome={() => setActiveGame(null)}
      onAward={awardPoints}
    /> : <main className="main-content">
      <Hero onExplore={() => document.getElementById("juegos")?.scrollIntoView({ behavior: "smooth" })} />
      <Stats playerCount={players.length} totalPoints={totalPoints} leader={ranking[0]} />
      <section className="setup-grid">
        <PlayerManager players={players} scores={scores} onAdd={addPlayer} onRemove={removePlayer} />
        <Leaderboard ranking={ranking} scores={scores} />
      </section>
      <GameGrid games={GAMES} onSelect={setActiveGame} />
      <footer className="footer"><span>✦ NAVIDAD EN FAMILIA ✦</span><span>Que los mejores recuerdos sean compartidos.</span></footer>
    </main>}
  </div>;
}
