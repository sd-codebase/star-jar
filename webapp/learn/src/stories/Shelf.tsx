import { Link } from "react-router";
import { motion } from "motion/react";
import { useStories, type LibraryStory as Story } from "./library";
import { loadStoriesRead } from "../shared/offline-store";
import { useChild } from "../shared/ChildContext";
import { Pic } from "../art/Pic";
import { SoundToggle } from "../app/SoundToggle";
import { UiIcon } from "../art/soft3d/UiIcon";
import { STORY_COVERS } from "./covers";
import { useOnScreen } from "./parts";
import "./stories.css";

const SHELVES: { id: Story["shelf"]; title: string }[] = [
  { id: "short", title: "Short stories" },
  { id: "long", title: "Longer stories" },
];

/** The Story Library: books on wooden shelves. Tap a book to read it. */
export function Shelf() {
  const done = loadStoriesRead(useChild().id);
  const stories = useStories();
  return (
    <div className="st-library">
      <div className="page">
        <header className="page-bar">
          <Link to="/" className="icon-btn" aria-label="Home">
            <UiIcon name="home" />
          </Link>
          <h1 className="page-title">📚 Story Library</h1>
          <div className="bar-actions">
            <SoundToggle />
          </div>
        </header>
        <p className="st-lib-sub">Pick a book. Tap any word to hear it.</p>

        {SHELVES.map((shelf) => (
          <section key={shelf.id} className="st-shelf" aria-label={shelf.title}>
            <h2>{shelf.title}</h2>
            <div className="st-books">
              {stories.filter((s) => s.shelf === shelf.id).map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <Book story={s} read={done.includes(s.id)} />
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/** One book. A drawn cover if the story has one, else its emoji on a coloured book. */
function Book({ story: s, read }: { story: Story; read: boolean }) {
  const Cover = STORY_COVERS[s.id];
  const [ref, on] = useOnScreen<HTMLAnchorElement>();
  if (s.cover || Cover)
    return (
      <Link ref={ref} to={`/stories/${s.id}`} className={`st-book st-book-drawn ${on ? "live" : ""}`} style={{ ["--book" as string]: s.color }}>
        {s.cover ? <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: s.cover }} /> : Cover && <Cover />}
        <span className="st-book-ribbon">{s.title}</span>
        <span className="st-book-spine" aria-hidden="true" />
        {read && (
          <span className="st-book-done" role="img" aria-label="Read">
            ✓
          </span>
        )}
      </Link>
    );
  return (
    <Link to={`/stories/${s.id}`} className="st-book" style={{ ["--book" as string]: s.color }}>
      <span className="st-book-pic">
        <Pic id={s.pic} size="100%" decorative />
      </span>
      <span className="st-book-title">{s.title}</span>
      {read && <span className="st-book-done">✓ Read</span>}
    </Link>
  );
}
