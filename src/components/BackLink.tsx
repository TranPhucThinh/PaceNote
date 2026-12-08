import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
}

export function BackLink({ href, children }: Props) {
  return (
    <Link href={href} className="flex h-11 items-center text-[13px]">
      ← {children}
    </Link>
  );
}
