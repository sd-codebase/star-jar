import { Link } from "react-router";
import { updateSettings, useSettings, type Settings } from "../shared/settings";
import { useProgress } from "../shared/ProgressContext";
import { totalStars } from "../shared/progress-merge";
import { GAMES } from "../games/registry";
import { UiIcon } from "../art/soft3d/UiIcon";
import { StoryVoice } from "./StoryVoice";
import { ChildrenPanel } from "./ChildrenPanel";

export function GrownUps() {
  const { progress } = useProgress();
  const settings = useSettings();

  const change = (patch: Partial<Settings>) => updateSettings(patch);

  return (
    <div className="page grown">
      <header className="page-bar">
        <Link to="/" className="icon-btn" aria-label="Home"><UiIcon name="home" /></Link>
        <h1 className="page-title">Grown-ups</h1>
        <span className="icon-btn ghost" />
      </header>

      <ChildrenPanel />

      <section className="panel">
        <h2>Pictures</h2>
        <p className="note">See every picture in the letter and word activities. Check none shows as an empty box on this phone.</p>
        <Link to="/grown-ups/pictures" className="small-btn">See pictures</Link>
      </section>

      <section className="panel">
        <h2>Sound</h2>
        <label className="check">
          <input type="checkbox" checked={settings.soundOn} onChange={(e) => change({ soundOn: e.target.checked })} />
          Sounds: right and wrong sounds, and the win tune
        </label>
      </section>

      <section className="panel">
        <h2>Story voice</h2>
        <p className="note">In the Story Library, a tapped word is read out slowly.</p>
        <StoryVoice />
      </section>

      <section className="panel">
        <h2>Progress</h2>
        <p>Total stars: <b>{totalStars(progress)}</b></p>
        <table className="progress-table">
          <thead>
            <tr><th>Activity</th><th>Levels done</th><th>Surprise wins</th></tr>
          </thead>
          <tbody>
            {GAMES.map((g) => {
              const gp = progress.games[g.id];
              return (
                <tr key={g.id}>
                  <td>{g.title}</td>
                  <td>{gp ? Object.keys(gp.levels).length : 0} / 10</td>
                  <td>{gp?.surpriseWins ?? 0}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <p className="note version">App version: {__APP_VERSION__} (UTC)</p>
    </div>
  );
}
