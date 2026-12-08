interface Props {
  height?: number;
}

/** Topographic contour decoration behind a card's content. */
export function Topo({ height = 130 }: Props) {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox={`0 0 360 ${height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" className="stroke-aqua" strokeWidth="1">
        <path d="M250 64c0-22 18-36 40-34s34 18 30 36-22 30-42 28-28-12-28-30z" />
        <path d="M226 64c-2-36 26-58 60-56s54 28 46 58-36 50-66 46-38-18-40-48z" />
        <path d="M200 62c-4-50 36-80 82-76s74 38 62 80-48 70-92 64-48-24-52-68z" />
        <path d="M174 60c-6-64 48-104 106-98s96 50 80 104-62 92-118 84-64-30-68-90z" />
      </g>
    </svg>
  );
}
