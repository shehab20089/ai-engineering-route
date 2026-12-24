import { useEffect } from "react";

import { useLanguage } from "@/hooks/useLanguage";

import { useProgressStore } from "../stores/useProgressStore";

const VISIBLE_FOR = 10_000;

export function UndoBar() {
  const { t } = useLanguage();
  const undo = useProgressStore((state) => state.undo);
  const undoLast = useProgressStore((state) => state.undoLast);
  const dismissUndo = useProgressStore((state) => state.dismissUndo);

  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(dismissUndo, VISIBLE_FOR);
    return () => clearTimeout(timer);
  }, [undo, dismissUndo]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-5 z-10 flex justify-center px-4">
      {undo ? (
        <div className="pointer-events-auto flex items-center gap-2 bg-ink ps-5 pe-2 text-glaze">
          <p className="me-3">{t(`undo.${undo.reason}`)}</p>
          <button
            type="button"
            onClick={undoLast}
            className="min-h-12 px-3 font-semibold underline underline-offset-4"
          >
            {t("undo.action")}
          </button>
          <button type="button" onClick={dismissUndo} className="min-h-12 px-3">
            {t("undo.dismiss")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
