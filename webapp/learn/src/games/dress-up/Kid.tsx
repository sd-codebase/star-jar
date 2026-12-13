/** A simple drawn child to dress. The box is 100 wide and 200 tall. */
export function Kid({ kind }: { kind: "boy" | "girl" }) {
  const skin = "#f8c9a0";
  const hair = kind === "girl" ? "#7c3f1d" : "#3f2a1d";
  return (
    <svg viewBox="0 0 100 200" width="100%" height="100%" aria-hidden="true">
      {kind === "girl" && (
        <>
          <circle cx="22" cy="42" r="10" fill={hair} />
          <circle cx="78" cy="42" r="10" fill={hair} />
        </>
      )}
      <rect x="42" y="56" width="16" height="12" fill={skin} />
      <path d="M30 70h40l8 50h-56z" fill="#fff" stroke="#d6d3d1" strokeWidth="2" />
      <path d="M30 72l-12 40M70 72l12 40" stroke={skin} strokeWidth="9" strokeLinecap="round" />
      <path d="M40 120v56M60 120v56" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <circle cx="50" cy="38" r="22" fill={skin} stroke="#e0a77a" strokeWidth="2" />
      <path d={kind === "girl" ? "M28 36c0-18 10-24 22-24s22 6 22 24c-6-8-14-12-22-12s-16 4-22 12z" : "M29 32c2-14 10-20 21-20s19 6 21 20c-6-6-13-9-21-9s-15 3-21 9z"} fill={hair} />
      <circle cx="42" cy="40" r="2.6" fill="#3a2e39" />
      <circle cx="58" cy="40" r="2.6" fill="#3a2e39" />
      <path d="M44 49q6 5 12 0" fill="none" stroke="#3a2e39" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="37" cy="47" r="3" fill="#fb7185" opacity=".4" />
      <circle cx="63" cy="47" r="3" fill="#fb7185" opacity=".4" />
    </svg>
  );
}
