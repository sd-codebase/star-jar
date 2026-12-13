import { useEffect, useState } from "react";
import { canSpeak, clipFor, isIndian, speakWord, storyVoice } from "../shared/speak";
import CLIP_LIST from "../stories/word-audio.json";

/**
 * Grown-ups panel: which voice reads the story words.
 * Most words have a ready-made clip (voice "Mary", Indian English). Same on every device.
 * A word with no clip uses the device's own voice. We show which one, and how to add an Indian one.
 */
export function StoryVoice() {
  const [voice, setVoice] = useState(storyVoice);

  // Some browsers load their voices late.
  useEffect(() => {
    const s = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    const on = () => setVoice(storyVoice());
    s?.addEventListener?.("voiceschanged", on);
    const t = setTimeout(on, 800);
    return () => {
      s?.removeEventListener?.("voiceschanged", on);
      clearTimeout(t);
    };
  }, []);

  const clips = (CLIP_LIST as string[]).length;
  const indian = isIndian(voice);
  return (
    <>
      <p>
        Story words: <b>Mary 🇮🇳 (Indian English)</b>, ready-made for {clips} words. Same on every device. Works offline.
      </p>
      <button type="button" className="small-btn" onClick={() => speakWord(clipFor("please") ? "please" : "hello")}>
        🔊 Try it
      </button>
      {!canSpeak() ? (
        <p className="note">Backup voice: none. A new word with no clip stays quiet.</p>
      ) : (
        <p className="note">
          Backup voice, for a new word with no clip: <b>{voice ? `${voice.name} (${voice.lang})` : "the device's own voice"}</b> {indian ? "🇮🇳" : ""}
        </p>
      )}
      {canSpeak() && !indian && (
        <div className="note">
          <p>The backup voice is not Indian. You can add an Indian one. Then open the app again:</p>
          <ul>
            <li><b>iPhone / iPad:</b> Settings → Accessibility → Spoken Content → Voices → English → India.</li>
            <li><b>Android:</b> Settings → System → Languages → Text-to-speech → Google → English (India).</li>
            <li><b>Windows:</b> Settings → Time &amp; language → Speech → Add voices → English (India).</li>
            <li><b>Mac:</b> System Settings → Accessibility → Spoken Content → System voice → Manage voices → English (India).</li>
          </ul>
        </div>
      )}
    </>
  );
}
