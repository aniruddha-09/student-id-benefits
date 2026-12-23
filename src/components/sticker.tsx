import type { Art, Benefit } from "@/lib/benefits";

/** Die-cut stickers: a shape with a white border, and one flat drawing on top. */
const SHAPES = {
  round: "M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88z",
  square: "M24 9h52q15 0 15 15v52q0 15-15 15H24Q9 91 9 76V24Q9 9 24 9z",
  burst: "M50 5l10 10 14-5 5 14 14 5-4 14 9 9-9 10 3 14-14 4-5 14-14-4-10 9-9-10-14 4-5-14-14-5 5-14-9-9 10-10-5-14 14-4 5-14 14 5z",
  ticket: "M12 20h76q5 0 5 5v14a11 11 0 0 0 0 22v14q0 5-5 5H12q-5 0-5-5V61a11 11 0 0 0 0-22V25q0-5 5-5z",
  flower: "M50 7q14 0 17 13 13-5 21 6t-2 21q12 7 8 20t-18 13q-1 14-14 16t-20-10q-11 9-22 2T14 68Q2 62 6 49t16-14Q19 21 30 14t20-7z",
};

const COLOURS = { red: "#ff5636", sky: "#8fd0ff", butter: "#ffd43a", lilac: "#c3adff", ink: "#12263a", mint: "#7fe3b4", pink: "#ff9ecb" };
type Look = [keyof typeof SHAPES, keyof typeof COLOURS];

const LOOKS: Record<Art, Look> = {
  code: ["square", "ink"], chip: ["round", "lilac"], cloud: ["flower", "sky"], note: ["square", "butter"], pen: ["round", "pink"],
  sheet: ["square", "mint"], cube: ["burst", "red"], spark: ["round", "ink"], brush: ["flower", "red"], music: ["round", "mint"],
  play: ["ticket", "red"], plane: ["round", "sky"], train: ["ticket", "butter"], metro: ["round", "lilac"], bus: ["ticket", "red"],
  laptop: ["square", "lilac"], phone: ["burst", "butter"], museum: ["ticket", "pink"], bank: ["burst", "mint"],
};

/** Benefits that share a drawing get their own shape and colour, so no two on a card look alike. */
const OWN: Record<string, Look> = {
  jetbrains: ["burst", "ink"], "apple-music": ["burst", "pink"], "train-pass": ["round", "butter"],
  msrtc: ["square", "red"], pmpml: ["ticket", "mint"], "mumbai-metro-3": ["burst", "mint"], "nagpur-metro": ["flower", "red"],
  "air-india": ["burst", "red"], akasa: ["flower", "butter"], spicejet: ["ticket", "red"],
  dell: ["round", "sky"], lenovo: ["flower", "pink"], "national-museum": ["ticket", "sky"],
};

const I = "#12263a";
const W = "#fff";
const DRAWINGS: Record<Art, React.ReactNode> = {
  code: <g fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path stroke="#7fe3b4" d="M35 36L21 50l14 14M65 36l14 14-14 14" /><path stroke="#ffd43a" d="M55 31L45 69" /></g>,
  chip: <><path stroke={I} strokeWidth="5" strokeLinecap="round" d="M50 22v-6" /><circle cx="50" cy="16" r="4" fill="#ff5636" /><rect x="25" y="25" width="50" height="40" rx="12" fill={I} /><circle cx="40" cy="43" r="5.500" fill="#7fe3b4" /><circle cx="60" cy="43" r="5.500" fill="#7fe3b4" /><path d="M42 55h16" stroke={W} strokeWidth="4" strokeLinecap="round" /><path d="M36 70h28v8H36z" fill={I} /></>,
  cloud: <><path d="M32 66q-13-1-13-12t12-12q3-15 19-15t19 15q13 0 13 12T69 66z" fill={W} /><path d="M50 74V48m-9 8l9-9 9 9" fill="none" stroke={I} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></>,
  note: <><path d="M28 22h36l10 10v46H28z" fill={W} /><path d="M64 22v10h10z" fill="#ff5636" /><path d="M36 42h28M36 53h28M36 64h17" stroke={I} strokeWidth="5" strokeLinecap="round" /></>,
  pen: <><path d="M64 20l16 16-36 36-20 4 4-20z" fill={I} /><path d="M28 56l16 16-20 4z" fill={W} /><path d="M56 28l16 16" stroke="#ffd43a" strokeWidth="5" /></>,
  sheet: <><rect x="22" y="25" width="56" height="50" rx="5" fill={W} /><path d="M22 41h56M41 25v50M22 58h56" stroke={I} strokeWidth="4" /><rect x="43" y="43" width="33" height="13" fill="#ff5636" /></>,
  cube: <><path d="M50 22l25 14-25 14-25-14z" fill={W} /><path d="M25 36l25 14v28L25 64z" fill="#ffd43a" /><path d="M75 36L50 50v28l25-14z" fill={I} /></>,
  spark: <><path d="M48 19q3 27 28 31-25 4-28 31-3-27-28-31 25-4 28-31z" fill="#ffd43a" /><path d="M74 19q1 10 10 11-9 2-10 11-1-9-10-11 9-1 10-11z" fill="#8fd0ff" /></>,
  brush: <><path d="M75 19q5 4 1 10L55 58 43 48l23-28q5-5 9-1z" fill={I} /><path d="M41 50l12 10q0 18-28 18 8-5 7-14 1-12 9-14z" fill="#ffd43a" /></>,
  music: <><path d="M40 68V30l32-8v38" fill="none" stroke={I} strokeWidth="6" strokeLinejoin="round" /><path d="M40 30l32-8v11l-32 8z" fill={I} /><ellipse cx="32" cy="69" rx="11" ry="9" fill="#ff5636" /><ellipse cx="64" cy="61" rx="11" ry="9" fill="#ff5636" /></>,
  play: <><rect x="27" y="29" width="46" height="42" rx="6" fill={W} /><path d="M43 39v22l19-11z" fill={I} /></>,
  plane: <path d="M80 20q6 6-2 14L65 47l6 28-6 5-13-22-12 12 1 9-5 4-6-13-13-6 4-5 9 1 12-12-22-13 5-6 28 6 13-13q8-8 14-2z" fill={W} stroke={I} strokeWidth="4" strokeLinejoin="round" />,
  train: <><path d="M34 26h32q10 0 10 10v24q0 8-8 8H32q-8 0-8-8V36q0-10 10-10z" fill="#ff5636" /><path d="M31 35h16v14H31zM53 35h16v14H53z" fill={W} /><circle cx="36" cy="59" r="4" fill="#ffd43a" /><circle cx="64" cy="59" r="4" fill="#ffd43a" /><path d="M36 69l-6 8m34-8l6 8" stroke={I} strokeWidth="5" strokeLinecap="round" /></>,
  metro: <><path d="M36 20h28q12 0 12 14v28q0 7-7 7H31q-7 0-7-7V34q0-14 12-14z" fill={W} /><path d="M31 32h38v18H31z" fill={I} /><path d="M43 25h14" stroke="#ff5636" strokeWidth="5" strokeLinecap="round" /><circle cx="36" cy="59" r="4" fill="#ff5636" /><circle cx="64" cy="59" r="4" fill="#ff5636" /><path d="M36 70l-6 9m34-9l6 9" stroke={I} strokeWidth="5" strokeLinecap="round" /></>,
  bus: <><path d="M23 30h50q6 0 6 6v30H21V32q0-2 2-2z" fill={W} /><path d="M27 37h12v12H27zM43 37h12v12H43zM59 37h16v12H59z" fill={I} /><path d="M21 55h58v5H21z" fill="#ffd43a" /><circle cx="35" cy="67" r="7" fill={I} /><circle cx="66" cy="67" r="7" fill={I} /></>,
  laptop: <><rect x="26" y="28" width="48" height="33" rx="4" fill={I} /><path d="M31 33h38v23H31z" fill="#7fe3b4" /><path d="M17 64h66l-5 9H22z" fill={W} /></>,
  phone: <><rect x="34" y="20" width="32" height="60" rx="6" fill={I} /><path d="M38 28h24v40H38z" fill="#8fd0ff" /><path d="M38 68V54l24-14v28z" fill="#ff5636" /><circle cx="50" cy="74" r="2.500" fill={W} /></>,
  museum: <><path d="M50 25l28 13v5H22v-5z" fill={I} /><path d="M28 46h8v20h-8zM46 46h8v20h-8zM64 46h8v20h-8z" fill={W} /><path d="M22 68h56v7H22z" fill={I} /></>,
  bank: <><path d="M29 45q0-16 21-16 10 0 16 6l8-3-1 9q5 4 5 6h4v11h-6q-2 5-6 7v9H60v-6H44v6H33v-9q-6-6-4-20z" fill="#ff5636" /><path d="M43 36h13" stroke={W} strokeWidth="4" strokeLinecap="round" /><circle cx="66" cy="47" r="3" fill={I} /><circle cx="50" cy="19" r="7" fill="#ffd43a" stroke={I} strokeWidth="3" /></>,
};

export function Sticker({ benefit, className = "" }: { benefit: Pick<Benefit, "id" | "art">; className?: string }) {
  const [shape, colour] = OWN[benefit.id] ?? LOOKS[benefit.art];
  return (
    <svg className={`sticker ${className}`} viewBox="-4 -4 108 108" aria-hidden="true">
      <path className="cut" d={SHAPES[shape]} />
      <path d={SHAPES[shape]} fill={COLOURS[colour]} />
      {DRAWINGS[benefit.art]}
    </svg>
  );
}
