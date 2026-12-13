import { Link } from "react-router";
import { UiIcon } from "../art/soft3d/UiIcon";

export function NotFound() {
  return (
    <div className="center-page">
      <h1>Oops! We can't find that.</h1>
      <Link to="/" className="big-btn go"><UiIcon name="home" /> Home</Link>
    </div>
  );
}
