interface Props {
  size: number;
}

export function Logo({ size }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 5 5" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M0 0h1v1H0zM1 1h1v1H1zM2 2h3v1H2zM1 3h1v1H1zM0 4h1v1H0z" fill="currentColor" />
    </svg>
  );
}
