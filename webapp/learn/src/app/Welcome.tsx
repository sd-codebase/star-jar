import { Art } from "../art/Art";
import { useChildren } from "../shared/ChildContext";
import { ChildForm } from "./ChildForm";

/** Shown once, on the first visit. It asks for the first child's name and face. More children are added in Grown-ups. */
export function Welcome() {
  const { add, choose } = useChildren();
  return (
    <div className="center-page">
      <Art id="sun" size={110} decorative />
      <h1 className="brand">Welcome!</h1>
      <div className="panel login-form">
        <p className="welcome-q">What is your child's name?</p>
        <ChildForm
          button="Let's play!"
          onSave={(name, face) => {
            const r = add(name, face);
            if (typeof r !== "string") choose(r.id);
            return r;
          }}
        />
      </div>
    </div>
  );
}
