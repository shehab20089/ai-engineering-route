import { useLanguage } from "@/hooks/useLanguage";

import { useProgressStore } from "../stores/useProgressStore";

const field = "w-full border-2 border-rule bg-glaze px-3 py-2 placeholder:text-ink-soft focus:border-cobalt";

export function StepNotes({ stepId, hasLink }: { stepId: string; hasLink: boolean }) {
  const { t } = useLanguage();
  const note = useProgressStore((state) => state.notes[stepId] ?? "");
  const link = useProgressStore((state) => state.links[stepId] ?? "");
  const setNote = useProgressStore((state) => state.setNote);
  const setLink = useProgressStore((state) => state.setLink);

  return (
    <div className="flex flex-col gap-3 pt-1 pb-2">
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        {t("step.note")}
        <textarea
          dir="auto"
          rows={3}
          value={note}
          placeholder={t("step.notePlaceholder")}
          onChange={(event) => setNote(stepId, event.target.value)}
          className={`${field} text-base font-normal`}
        />
      </label>
      {hasLink ? (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          {t("step.link")}
          <input
            type="url"
            dir="ltr"
            inputMode="url"
            value={link}
            placeholder="https://github.com/shehab20089/"
            onChange={(event) => setLink(stepId, event.target.value)}
            className={`${field} min-h-11 text-base font-normal`}
          />
        </label>
      ) : null}
      {/^https?:\/\/\S+\.\S+/.test(link) ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="w-fit break-all text-cobalt underline underline-offset-4"
        >
          {link}
        </a>
      ) : null}
    </div>
  );
}
