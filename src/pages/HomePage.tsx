
import ModeSelector from "../components/home/ModeSelector";
import Leaderboard from "../components/home/Leaderboard";
import PlayButton from "../components/home/PlayButton";

const HomePage = () => {
  return (
    <main className="home-layout fade-in">
      {/* Left column */}
      <div className="home-left">
        <header className="home-hero">
          <span className="home-hero-kicker">
            <span className="home-hero-kicker-dot" />
            Geografía &amp; Banderas
          </span>
          <h1>
            Flag<br />
            <span>Guess</span>
          </h1>
          <p className="home-hero-subtitle">
            Poné a prueba tu conocimiento del mundo. Elegí una modalidad,
            respondé antes de que el reloj llegue a cero y superá el récord.
          </p>
        </header>

        <section aria-label="Selección de modo de juego">
          <div className="section-header">
            <h2 className="section-title">Modo de Juego</h2>
            <span className="section-hint">Elegí una modalidad</span>
          </div>
          <ModeSelector />
        </section>

        <div className="play-button-wrapper">
          <PlayButton />
        </div>
      </div>

      {/* Right column */}
      <aside className="home-right" aria-label="Tabla de posiciones">
        <Leaderboard />
      </aside>
    </main>
  );
};

export default HomePage;
