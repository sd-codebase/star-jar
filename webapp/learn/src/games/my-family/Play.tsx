import { useMemo, useRef } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { SortBoard } from "../../shared/SortBoard";
import { notify } from "../../shared/notify";
import "./style.css";

const nice = (id: string) => picLabel(id)[0].toUpperCase() + picLabel(id).slice(1);

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const zones = useMemo(() => {
    // The spots are in a different order from the people in the tray.
    const order = [...puzzle.people].sort();
    return order.map((id) => ({
      id,
      label: nice(id),
      head: (
        <>
          {puzzle.hint !== "none" && (
            <span className={`mf-hint ${puzzle.hint}`}>
              <Pic id={id} size={puzzle.hint === "picture" ? 40 : 34} decorative />
            </span>
          )}
          <span className="mf-name">{nice(id)}</span>
        </>
      ),
    }));
  }, [puzzle]);
  const misses = useRef(0);
  return (
    <>
      <div className="mf-frame"><Pic id="people" size="1.5em" decorative /> My Family</div>
      <SortBoard
        cols={puzzle.people.length <= 4 ? 2 : 4}
        compact={puzzle.people.length > 4}
        items={puzzle.people.map((id) => ({ id, label: nice(id), view: <Pic id={id} size="100%" decorative /> }))}
        zones={zones}
        fits={(item, zone) => item === zone}
        wrongText={(item) => `This is ${item.label}. Find the ${item.label} spot.`}
        miss={() => (misses.current += 1)}
        onFinish={() => {
          notify("What a lovely family!", "success", 1400);
          setTimeout(() => onDone({ mistakes: misses.current }), 1300);
        }}
      />
    </>
  );
}
