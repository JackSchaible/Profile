/** Fictional, original art and shots for the home page schedule board. */

export type ArtShape =
  | { kind: "path"; d: string }
  | { kind: "ring"; x: number; y: number; r: number; filled?: boolean }
  | { kind: "star"; x: number; y: number; size: number }
  | { kind: "petal"; x: number; y: number; angle: number; d: string };

export interface ShotNote {
  id: number;
  title: string;
  colour: string;
  tilt: number;
  art: ArtShape[];
}

export const DAYS = ["Mon", "Tue", "Wed"] as const;
export const STAGES = ["Stage A", "Stage B"] as const;
export const INITIAL_SLOTS: (number | undefined)[] = [0, 1, 2, 3, undefined, 4];

const path = (d: string): ArtShape => ({ kind: "path", d });
const ring = (x: number, y: number, r: number, filled = false): ArtShape => ({
  kind: "ring",
  x,
  y,
  r,
  filled,
});
const star = (x: number, y: number, size: number): ArtShape => ({
  kind: "star",
  x,
  y,
  size,
});

const petals: ArtShape[] = Array.from({ length: 7 }, (_, index) => ({
  kind: "petal" as const,
  x: 61,
  y: 27,
  angle: (index * 360) / 7,
  d: "M-4 -6 C-17 -31 16 -34 4 -6",
}));

export const NOTES: ShotNote[] = [
  {
    id: 0,
    title: "Liftoff",
    colour: "#ffdc67",
    tilt: -5,
    art: [
      path(
        "M43 47 Q57 18 95 12 Q94 45 63 61Z M46 42 Q36 36 24 46 L42 49 M68 59 Q67 72 50 79 L54 58 M40 53 L56 65 M45 64 Q36 74 20 77 Q23 63 36 59 M79 18 L93 30",
      ),
      ring(70, 35, 7),
      star(34, 21, 1.1),
      star(101, 57, 1.1),
      ring(51, 13, 1.4, true),
      ring(96, 68, 1.5, true),
      path("M30 68 L36 64 M22 53 l-6 4 M79 62 l-5 6"),
    ],
  },
  {
    id: 1,
    title: "The crossing",
    colour: "#94d7c5",
    tilt: 3,
    art: [
      path(
        "M6 66 L35 28 L53 55 L77 15 L111 65 M26 40 L34 43 L39 37 M64 36 L72 32 L79 40 L85 29 M48 66 L54 54 M12 69 Q35 65 52 67 T119 70 M86 81 Q83 75 61 75 Q48 72 71 68",
      ),
      ring(50, 21, 8),
      path("M102 19 h13 M100 26 h19 M16 24 h12"),
      ...[
        [19, 61],
        [95, 58],
        [106, 62],
      ].map(([x, y]) => path(`M${x} ${y}l5 -11 l5 11 h-10 m5 0 v6`)),
    ],
  },
  {
    id: 2,
    title: "Moonrise",
    colour: "#c6bcfd",
    tilt: -3,
    art: [
      path(
        "M73 10 A33 33 0 1 0 92 63 Q65 65 59 40 Q56 21 73 10 M44 28 Q36 42 43 53 M46 58 L49 61",
      ),
      star(86, 32, 1.35),
      star(105, 47, 0.84),
      star(25, 23, 0.74),
      star(21, 62, 0.83),
      ring(102, 18, 1.8, true),
      ring(73, 48, 1.4, true),
      ring(92, 74, 1.5, true),
    ],
  },
  {
    id: 3,
    title: "At sea",
    colour: "#a5d6fa",
    tilt: 3,
    art: [
      path(
        "M12 69 Q20 61 28 68 T44 68 T60 68 T76 68 T92 68 T108 68 M28 53 H100 L87 66 M42 65 L28 53 M62 52 V8 L35 46 H62 M69 16 Q92 37 90 48 H69Z M62 10 L78 6 L75 15 L62 13 M29 78 Q36 73 43 78 T57 78 M10 27 Q16 23 22 30 Q23 24 32 23 M94 19 Q100 14 106 21 Q108 15 117 16",
      ),
      ring(47, 59, 1.5, true),
      ring(55, 59, 1.5, true),
    ],
  },
  {
    id: 4,
    title: "Bloom",
    colour: "#ffa284",
    tilt: -4,
    art: [
      path(
        "M63 79 Q68 58 63 41 M65 71 Q51 47 30 50 Q38 67 65 71 M66 66 Q74 44 99 48 Q95 63 66 66 M45 56 L56 65 M82 55 L72 63 M37 78 Q65 74 89 78",
      ),
      ring(61, 27, 7),
      ...petals,
      star(99, 23, 1.05),
      star(28, 31, 0.8),
    ],
  },
];
