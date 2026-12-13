import { useSearchParams } from "react-router";
import { Pic as PicReal, picLabel } from "../art/Pic";
import { UiIcon, type UiIconName } from "../art/soft3d/UiIcon";

/** "ui:home" shows the UiIcon called home. Other ids show a picture. */
function Pic({ id, size, decorative }: { id: string; size: string; decorative?: boolean }) {
  if (id.startsWith("ui:")) return <UiIcon name={id.slice(3) as UiIconName} size={size} />;
  return <PicReal id={id} size={size} decorative={decorative} />;
}

/** Dev only: /dev/pics?ids=apple,cat,ui:home shows pictures big and small, to check drawings. */
export function DevPics() {
  const [q] = useSearchParams();
  const ids = (q.get("ids") ?? "").split(",").filter(Boolean);
  return (
    <div style={{ padding: 16, background: "#faf7f2", minHeight: "100vh" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 130px)", gap: 12 }}>
        {ids.map((id) => (
          <div key={id} style={{ background: "#fff", borderRadius: 16, padding: 8, textAlign: "center", fontWeight: 700, fontSize: 13 }}>
            <div style={{ width: 110, height: 110, margin: "0 auto" }}>
              <Pic id={id} size="100%" decorative />
            </div>
            <div>{id}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 6 }}>
              <div style={{ width: 40, height: 40 }}>
                <Pic id={id} size="100%" decorative />
              </div>
              <span style={{ alignSelf: "center", color: "#999" }}>{picLabel(id)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
