/**
 * One bedroom drawn twice: a line drawing on a grid on the left, the finished,
 * furnished room on the right. Pure SVG, no images to load.
 */

type Fill = Record<
  "wall" | "floor" | "sky" | "head" | "bed" | "sheet" | "pillow" | "side" | "lamp" | "rug",
  string
>;

const INK = "#1b1c1e";
const RUST = "#a3421f";
const FINISHED: Fill = {
  wall: "#EDE6DB",
  floor: "#B98B63",
  sky: "#BFD8E4",
  head: "#5E4634",
  bed: "#7A5A45",
  sheet: "#F6F2EA",
  pillow: "#E7DCCB",
  side: "#6B4F3B",
  lamp: "#F2C98A",
  rug: RUST,
};

function Room({ fill }: { fill?: Fill }) {
  const f = (k: keyof Fill) => (fill ? fill[k] : undefined);
  return (
    <>
      <rect x="40" y="40" width="560" height="300" fill={f("wall")} />
      <rect x="40" y="340" width="560" height="60" fill={f("floor")} />
      <rect x="380" y="90" width="160" height="150" fill={f("sky")} />
      <line x1="460" y1="90" x2="460" y2="240" />
      <line x1="380" y1="165" x2="540" y2="165" />
      <rect x="150" y="150" width="340" height="40" fill={f("head")} />
      <rect x="120" y="250" width="400" height="70" fill={f("bed")} />
      <rect x="120" y="230" width="400" height="26" fill={f("sheet")} />
      <rect x="170" y="206" width="90" height="30" fill={f("pillow")} />
      <rect x="380" y="206" width="90" height="30" fill={f("pillow")} />
      <rect x="60" y="270" width="50" height="70" fill={f("side")} />
      <rect x="530" y="270" width="50" height="70" fill={f("side")} />
      <line x1="85" y1="40" x2="85" y2="200" />
      <circle cx="85" cy="212" r="16" fill={f("lamp")} />
      <line x1="555" y1="40" x2="555" y2="200" />
      <circle cx="555" cy="212" r="16" fill={f("lamp")} />
      <rect x="250" y="320" width="140" height="80" fill={f("rug")} />
    </>
  );
}

const gridX = Array.from({ length: 15 }, (_, i) => 40 + i * 20);
const gridY = Array.from({ length: 21 }, (_, i) => 20 + i * 20);

export function RoomDrawing() {
  return (
    <div
      role="img"
      aria-label="Illustration: the same bedroom shown as a line drawing on the left and as a finished, furnished room on the right"
      className="relative aspect-[16/11] w-full overflow-hidden rounded-[3px] border border-line bg-white"
    >
      <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <clipPath id="room-left">
            <rect x="0" y="0" width="320" height="440" />
          </clipPath>
          <clipPath id="room-right">
            <rect x="320" y="0" width="320" height="440" />
          </clipPath>
        </defs>

        <g clipPath="url(#room-left)">
          <g stroke={INK} strokeOpacity=".08" strokeWidth="1">
            {gridX.map((x) => (
              <line key={`x${x}`} x1={x} y1="20" x2={x} y2="420" />
            ))}
            {gridY.map((y) => (
              <line key={`y${y}`} x1="20" y1={y} x2="320" y2={y} />
            ))}
          </g>
          <g fill="none" stroke={INK} strokeWidth="1.6">
            <Room />
          </g>
          <g stroke={RUST} strokeWidth="1.2" fill={RUST}>
            <line x1="120" y1="372" x2="300" y2="372" />
            <line x1="120" y1="364" x2="120" y2="380" />
            <text x="210" y="392" fontSize="13" textAnchor="middle" stroke="none" fontFamily="Inter, sans-serif">
              4.2 m
            </text>
          </g>
        </g>

        <g clipPath="url(#room-right)" stroke="#3a2b20" strokeWidth="1" strokeOpacity=".25">
          <Room fill={FINISHED} />
          <rect x="320" y="240" width="320" height="100" fill="#fff" fillOpacity=".06" stroke="none" />
        </g>

        <line x1="320" y1="0" x2="320" y2="440" stroke={RUST} strokeWidth="2" />
      </svg>
      <span className="absolute bottom-2.5 left-2.5 rounded-[2px] border border-line bg-white px-2 py-1 text-[11px] font-semibold">
        Drawn
      </span>
      <span className="absolute bottom-2.5 right-2.5 rounded-[2px] border border-line bg-white px-2 py-1 text-[11px] font-semibold">
        Seen, before it&apos;s built
      </span>
    </div>
  );
}
