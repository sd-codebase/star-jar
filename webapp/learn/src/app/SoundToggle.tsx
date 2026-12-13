import { updateSettings, useSettings } from "../shared/settings";
import { sounds } from "../shared/sounds";
import { UiIcon } from "../art/soft3d/UiIcon";

/** Turns the right, wrong and win sounds on or off. */
export function SoundToggle() {
  const { soundOn } = useSettings();
  const toggle = () => {
    updateSettings({ soundOn: !soundOn });
    if (!soundOn) setTimeout(() => sounds.good(), 0);
  };
  return (
    <button
      type="button"
      className={`icon-btn sound-toggle ${soundOn ? "" : "off"}`}
      onClick={toggle}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Sounds are on. Tap to turn them off." : "Sounds are off. Tap to turn them on."}
      title={soundOn ? "Sounds on" : "Sounds off"}
    >
      <UiIcon name={soundOn ? "bell" : "bell-off"} />
    </button>
  );
}
