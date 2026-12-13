import { useState, type FormEvent } from "react";
import { Link, Outlet } from "react-router";
import { UiIcon } from "../art/soft3d/UiIcon";
import { isRightAnswer, makeSum, type Sum } from "./parent-sum";

/**
 * A lock in front of every Grown-ups page.
 * A grown-up answers a sum like 347 + 6. A right answer opens the pages.
 * The lock stays open while you stay on Grown-ups pages. Leave, and it locks again.
 */
export function ParentGate({ firstSum }: { firstSum?: Sum }) {
  const [open, setOpen] = useState(false);
  if (open) return <Outlet />;
  return <SumLock firstSum={firstSum} onOpen={() => setOpen(true)} />;
}

export function SumLock({ firstSum, onOpen }: { firstSum?: Sum; onOpen: () => void }) {
  const [sum, setSum] = useState<Sum>(() => firstSum ?? makeSum());
  const [answer, setAnswer] = useState("");
  const [wrong, setWrong] = useState(false);

  const check = (e: FormEvent) => {
    e.preventDefault();
    if (isRightAnswer(sum, answer)) {
      onOpen();
      return;
    }
    setWrong(true);
    setAnswer("");
    setSum((s) => makeSum(Math.random, s));
  };

  return (
    <div className="center-page">
      <h1 className="brand"><UiIcon name="lock" /> Grown-ups</h1>
      <form className="panel login-form sum-lock" onSubmit={check}>
        <label className="field">
          For grown-ups. What is this sum?
          <span className="sum-q" aria-label={`${sum.a} plus ${sum.b}`}>{sum.a} + {sum.b} = ?</span>
          <input
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={4}
            autoComplete="off"
            placeholder="Answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ""))}
            autoFocus
            required
          />
        </label>
        <button className="big-btn go" disabled={!answer}>Open</button>
        {wrong && <p className="error" role="alert">Not right. Try this new sum.</p>}
      </form>
      <Link to="/" className="link-btn">Back to the games</Link>
    </div>
  );
}
