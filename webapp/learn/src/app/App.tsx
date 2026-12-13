import { BrowserRouter, HashRouter, Navigate, Route, Routes } from "react-router";
import { Shelf } from "../stories/Shelf";
import { Reader } from "../stories/Reader";
import { ChildProvider, useChildren } from "../shared/ChildContext";
import { WhoIsPlaying } from "./WhoIsPlaying";
import { ProgressProvider } from "../shared/ProgressContext";
import { Welcome } from "./Welcome";
import { ParentGate } from "./ParentGate";
import { Home } from "./Home";
import { LevelPicker } from "./LevelPicker";
import { GroupPage } from "./GroupPage";
import { DevPics } from "./DevPics";
import { DevArt } from "../stories/DevArt";
import { GameScreen } from "./GameScreen";
import { GrownUps } from "./GrownUps";
import { Pictures } from "./Pictures";
import { NotFound } from "./NotFound";
import { Notes } from "../shared/notify";
import { useFitScale } from "../shared/fit";

function Main() {
  const { children, current } = useChildren();
  // First visit: ask for the first child's name and face (their profile picture).
  if (children.length === 0) return <Welcome />;
  // More than one child: ask who is playing, each time the app starts.
  if (!current) return <WhoIsPlaying />;
  return (
    // A new key per child, so each child gets their own stars.
    <ProgressProvider key={current.id} childId={current.id}>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Old links to the login page go home. */}
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/grown-ups" element={<ParentGate />}>
          <Route index element={<GrownUps />} />
          <Route path="pictures" element={<Pictures />} />
        </Route>
        <Route path="/group/:groupId" element={<GroupPage />} />
        {import.meta.env.DEV && <Route path="/dev/pics" element={<DevPics />} />}
        {import.meta.env.DEV && <Route path="/dev/art" element={<DevArt />} />}
        <Route path="/stories" element={<Shelf />} />
        <Route path="/stories/:storyId" element={<Reader />} />
        <Route path="/game/:gameId" element={<LevelPicker />} />
        <Route path="/game/:gameId/:level" element={<GameScreen />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ProgressProvider>
  );
}

const Router = __MOBILE__ ? HashRouter : BrowserRouter;

export function App() {
  useFitScale();
  return (
    <Router {...(__MOBILE__ ? {} : { basename: "/learn" })}>
      <ChildProvider>
        <Main />
        <Notes />
      </ChildProvider>
    </Router>
  );
}
