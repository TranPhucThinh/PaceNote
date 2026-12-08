"use client";

import { useContext } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { InPanel } from "@/components/Panel";

interface Props {
  href: string;
  children: React.ReactNode;
}

export function BackLink({ href, children }: Props) {
  const inPanel = useContext(InPanel);
  const router = useRouter();
  const t = useTranslations("common");

  // In a panel, go back to the screen underneath rather than to a fixed page.
  const close = (e: React.MouseEvent) => {
    e.preventDefault();
    router.back();
  };

  return (
    <Link href={href} onClick={inPanel ? close : undefined} className="flex h-11 items-center text-[13px]">
      ← {inPanel ? t("close") : children}
    </Link>
  );
}
