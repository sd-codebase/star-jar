import { Art, Brick, BrickHouse, Butterfly, FlyingBits, GROUND, Heart, Land, Move, Pig, Place, Shadow, StickHouse, StrawHouse, Wind, Wolf } from "./kit";

/** Scarf colours tell the three pigs apart: straw, sticks, bricks. */
const P1 = "#facc15";
const P2 = "#22c55e";
const P3 = "#3b82f6";

/** 1. Three pigs set off to build a house each. */
function SetOff() {
  return (
    <Art label="Three little pigs walk off down the path">
      <Land />
      {/* A signpost */}
      <Place x={690} y={GROUND - 4}>
        <rect x="-5" y="-110" width="10" height="110" rx="4" fill="#8b5a2b" />
        <path d="M-44 -104 H40 l16 14 l-16 14 H-44 Z" fill="#f3d9a4" stroke="#8b5a2b" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-30 -90 H26 M14 -98 l12 8 l-12 8" stroke="#8b5a2b" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Place>
      {[
        [210, P1, 0],
        [370, P2, 0.25],
        [530, P3, 0.5],
      ].map(([x, c, d]) => (
        <Place key={c as string} x={x as number} s={0.95}>
          <Shadow w={50} />
          <Move move="a-hop" delay={d as number}>
            <Pig scarf={c as string} />
          </Move>
        </Place>
      ))}
    </Art>
  );
}

/** 2. The first pig makes a house of straw, then plays all day. */
function Straw() {
  return (
    <Art label="The first pig plays with a ball by his straw house">
      <Land />
      <Place x={540} s={1.05}>
        <Shadow w={100} />
        <StrawHouse />
      </Place>
      <Place x={240}>
        <Shadow w={50} />
        <Move move="a-hop">
          <Pig scarf={P1} />
        </Move>
      </Place>
      <Place x={330} y={GROUND - 20}>
        <Move move="a-ball">
          <circle r="18" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
          <path d="M-18 0 H18 M0 -18 V18" stroke="#fff" strokeWidth="4" />
        </Move>
      </Place>
      <g transform="translate(400 150)">
        <Butterfly color="#c084fc" />
      </g>
      <g transform="translate(700 200)">
        <Butterfly color="#fb923c" delay={-1} />
      </g>
    </Art>
  );
}

/** 3. The second pig makes a house of sticks, then sits in the sun. */
function Sticks() {
  return (
    <Art label="The second pig rests in the sun by his stick house">
      <Land kind="woods" />
      <Place x={520} s={1.05}>
        <Shadow w={100} />
        <StickHouse />
      </Place>
      {/* A tree stump seat and a resting pig */}
      <Place x={250}>
        <Shadow w={60} />
        <rect x="-38" y="-34" width="76" height="34" rx="6" fill="#9b6a3d" stroke="#6b3f1a" strokeWidth="3" />
        <ellipse cx="0" cy="-34" rx="38" ry="10" fill="#d9a066" stroke="#6b3f1a" strokeWidth="3" />
        <ellipse cx="0" cy="-34" rx="20" ry="5" fill="none" stroke="#b07a45" strokeWidth="2" />
        <g transform="translate(0 -38)">
          <Move move="a-breathe">
            <Pig scarf={P2} glasses />
          </Move>
        </g>
      </Place>
      {[0, 0.9].map((d, i) => (
        <g key={d} transform={`translate(${318 + i * 16} ${150 - i * 14})`}>
          <Move move="a-rise" delay={d}>
            <text x="0" y="0" fontSize={30 + i * 8} fontWeight="800" fill="#5a3312" opacity="0.75">
              z
            </text>
          </Move>
        </g>
      ))}
    </Art>
  );
}

/** 4. The third pig works hard on a house of bricks. */
function Bricks() {
  return (
    <Art label="The third pig builds a strong brick house">
      <Land />
      <Place x={540} s={1.05}>
        <Shadow w={110} />
        <BrickHouse lit={false} />
      </Place>
      {/* A pile of bricks, and one brick dropping on top */}
      <Place x={360}>
        <g transform="translate(-16 0)">
          <Brick />
        </g>
        <g transform="translate(16 0)">
          <Brick />
        </g>
        <g transform="translate(0 -12)">
          <Brick />
        </g>
        <g transform="translate(0 -24)">
          <Move move="a-drop">
            <Brick />
          </Move>
        </g>
      </Place>
      <Place x={230}>
        <Shadow w={50} />
        <Move move="a-work">
          <Pig scarf={P3} />
          {/* A hard hat */}
          <path d="M14 -102 a28 22 0 0 1 56 0 Z" fill="#facc15" stroke="#b8860b" strokeWidth="3" />
          <rect x="10" y="-104" width="64" height="7" rx="3" fill="#f59e0b" />
        </Move>
      </Place>
    </Art>
  );
}

/** 5. The wolf blows down the straw house. Two pigs run away. */
function Huff() {
  return (
    <Art label="The wolf blows the straw house and two pigs run away">
      <Land kind="woods" />
      <Place x={170} s={0.95}>
        <Shadow w={70} />
        <Move move="a-puff">
          <Wolf blowing />
        </Move>
      </Place>
      <g transform="translate(275 210)">
        <Wind />
      </g>
      <Place x={480} s={0.85}>
        <Shadow w={90} />
        <Move move="a-wobble">
          <StrawHouse />
        </Move>
        <g transform="translate(60 -150)">
          <FlyingBits color="#e7b53c" />
        </g>
      </Place>
      {[
        [650, P1, 0],
        [745, P2, 0.15],
      ].map(([x, c, d]) => (
        <Place key={c as string} x={x as number} s={0.75}>
          <Shadow w={44} />
          <Move move="a-run" delay={d as number}>
            <Pig scarf={c as string} happy={false} />
          </Move>
        </Place>
      ))}
    </Art>
  );
}

/** 6. The brick house stands strong. The wolf gives up. The pigs are safe. */
function Safe() {
  return (
    <Art label="The brick house stands strong, the wolf runs away and the pigs cheer">
      <Land />
      <Place x={420} s={1.1}>
        <Shadow w={115} />
        <BrickHouse />
      </Place>
      <Place x={215} s={0.8} flip>
        <Shadow w={60} />
        <Move move="a-flee">
          <Wolf tired />
        </Move>
      </Place>
      {[
        [590, P1, 0],
        [665, P2, 0.2],
        [740, P3, 0.4],
      ].map(([x, c, d]) => (
        <Place key={c as string} x={x as number} s={0.62}>
          <Shadow w={44} />
          <Move move="a-cheer" delay={d as number}>
            <Pig scarf={c as string} />
          </Move>
        </Place>
      ))}
      <g transform="translate(620 190)">
        <Heart />
      </g>
      <g transform="translate(700 170)">
        <Heart delay={0.8} />
      </g>
      <g transform="translate(760 200)">
        <Heart delay={1.6} />
      </g>
    </Art>
  );
}

export const THREE_PIGS_ART = {
  "pigs-1": SetOff,
  "pigs-2": Straw,
  "pigs-3": Sticks,
  "pigs-4": Bricks,
  "pigs-5": Huff,
  "pigs-6": Safe,
};
