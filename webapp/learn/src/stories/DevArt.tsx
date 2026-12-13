import { STORIES } from "./data";
import { SceneView } from "./parts";
import "./stories.css";

/** Dev only (/dev/art): every story picture on one page, to check them fast. */
export function DevArt() {
  return (
    <div style={{ padding: 12, background: "#fff" }}>
      {STORIES.map((s) => (
        <section key={s.id} id={s.id}>
          <h2 style={{ margin: "12px 0 6px" }}>{s.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {s.parts.map((p, i) => (
              <div key={i}>
                <SceneView scene={p.scene} art={p.art} />
                <small>
                  {i + 1}. {p.text.slice(0, 70)}…
                </small>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
