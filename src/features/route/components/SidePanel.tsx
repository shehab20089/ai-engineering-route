import { useRef } from "react";

import { useLanguage } from "@/hooks/useLanguage";

import { LATER, SKIPPED_COURSES } from "../data/leftOff";
import { useBackup } from "../hooks/useBackup";
import { useProgressStore } from "../stores/useProgressStore";

const textButton =
  "text-cobalt min-h-11 w-fit text-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-4";

export function SidePanel() {
  return (
    <aside className="flex flex-col gap-12">
      <LeftOff />
      <Later />
      <ProgressData />
    </aside>
  );
}

function LeftOff() {
  const { t, pick, formatMinutes } = useLanguage();
  const restored = useProgressStore((state) => state.restored);
  const addBack = useProgressStore((state) => state.addBack);

  return (
    <section aria-labelledby="left-off-heading">
      <h2 id="left-off-heading" className="text-2xl">
        {t("leftOff.heading")}
      </h2>
      <p className="mt-2 text-ink-soft">{t("leftOff.body")}</p>
      <ul className="mt-3">
        {SKIPPED_COURSES.map(({ step, reason }) => (
          <li key={step.id} className="border-t border-rule py-3">
            <p className="font-medium">
              {pick(step.title)}
              <span className="ms-3 text-sm font-normal whitespace-nowrap text-ink-soft">
                {formatMinutes(step.minutes)}
              </span>
            </p>
            <p className="text-sm text-ink-soft">{pick(reason)}</p>
            {restored.includes(step.id) ? (
              <a
                href={`#step-${step.id}`}
                className="inline-flex min-h-11 items-center font-semibold text-copper"
              >
                {t("leftOff.added")}
              </a>
            ) : (
              <button
                type="button"
                aria-label={`${t("leftOff.add")}: ${pick(step.title)}`}
                onClick={() => addBack(step.id)}
                className={textButton}
              >
                {t("leftOff.add")}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Later() {
  const { t, pick } = useLanguage();
  return (
    <section aria-labelledby="later-heading">
      <h2 id="later-heading" className="text-2xl">
        {t("later.heading")}
      </h2>
      <ul className="mt-3">
        {LATER.map((item) => (
          <li key={item.url} className="border-t border-rule py-3">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-medium text-cobalt underline underline-offset-4 hover:decoration-2"
            >
              {pick(item.title)}
            </a>
            <p className="mt-1 text-sm text-ink-soft">{pick(item.note)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProgressData() {
  const { t } = useLanguage();
  const clear = useProgressStore((state) => state.clear);
  const { download, upload, hasError } = useBackup();
  const fileInput = useRef<HTMLInputElement>(null);

  return (
    <section aria-labelledby="data-heading">
      <h2 id="data-heading" className="text-2xl">
        {t("data.heading")}
      </h2>
      <p className="mt-2 text-ink-soft">{t("data.body")}</p>
      <div className="mt-2 flex flex-col">
        <button type="button" onClick={download} className={textButton}>
          {t("data.download")}
        </button>
        <button type="button" onClick={() => fileInput.current?.click()} className={textButton}>
          {t("data.upload")}
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          aria-label={t("data.upload")}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void upload(file);
            event.target.value = "";
          }}
        />
        <button type="button" onClick={clear} className={textButton}>
          {t("data.clear")}
        </button>
      </div>
      {hasError ? (
        <p role="alert" className="mt-2 border-2 border-pin p-3">
          {t("data.badFile")}
        </p>
      ) : null}
    </section>
  );
}
