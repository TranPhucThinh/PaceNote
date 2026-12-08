interface Props {
  pressed: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}

/** Toggle button used in pickers (run type, effort, mood…). */
export function Choice({ pressed, onClick, className = "", children }: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`cursor-pointer rounded border ${pressed ? "border-ink bg-ink text-white" : "border-field bg-white text-ink"} ${className}`}
    >
      {children}
    </button>
  );
}
