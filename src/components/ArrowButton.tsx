import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
}

/** Full-width black action with an aqua arrow. */
export function ArrowButton({ href, children }: Props) {
  return (
    <Link
      href={href}
      className="flex h-13 items-center justify-between rounded bg-ink px-4 text-sm font-bold text-white"
    >
      <span>{children}</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="stroke-aqua" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

/** Bar pinned to the bottom of the screen (or of the panel / content column, see layout) for the main action. */
export function ActionBar({ children }: { children: React.ReactNode }) {
  return <div className="fixed inset-x-0 bottom-0 mx-auto flex max-w-[430px] gap-2 bg-white px-4 pt-3 pb-[18px] in-[.panel]:max-w-none lg:max-w-none lg:bg-transparent lg:px-0 lg:in-[.panel]:bg-white lg:in-[.panel]:px-4">{children}</div>;
}
