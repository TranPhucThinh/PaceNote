"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface Props {
  description: string;
}

/** "Xoá" button with a bottom-sheet confirmation (native <dialog>: focus trap and Esc for free). */
export function DeleteRun({ description }: Props) {
  const t = useTranslations("detail");
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="h-13 flex-1 cursor-pointer rounded border border-danger-line bg-white text-sm font-bold text-danger"
      >
        {t("delete")}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="del-title"
        className="fixed inset-x-0 top-auto bottom-0 mx-auto w-full max-w-[430px] rounded-t bg-white px-4 pt-5 pb-6 backdrop:bg-ink/55"
      >
        <div className="flex flex-col gap-2.5">
          <h2 id="del-title" className="text-base font-bold">
            {t("confirmTitle")}
          </h2>
          <p className="mb-1.5 text-[13px] leading-normal text-soft">{description}</p>
          {/* shortcut: goes back to the log without deleting; real delete comes in step 6. */}
          <Link href="/runs" className="flex h-13 items-center justify-center rounded bg-danger text-sm font-bold text-white">
            {t("confirmDelete")}
          </Link>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="h-13 cursor-pointer rounded border border-field bg-white text-sm"
          >
            {t("cancel")}
          </button>
        </div>
      </dialog>
    </>
  );
}
