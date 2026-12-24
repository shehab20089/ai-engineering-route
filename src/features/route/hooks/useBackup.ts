import { useState } from "react";

import { pickProgress, useProgressStore } from "../stores/useProgressStore";
import { parseBackup, type Backup } from "../validations/backupSchema";

/** Saves progress to a file and reads it back. */
export function useBackup() {
  const loadBackup = useProgressStore((state) => state.loadBackup);
  const [hasError, setHasError] = useState(false);

  const download = () => {
    const backup: Backup = {
      app: "ai-engineering-route",
      version: 1,
      progress: pickProgress(useProgressStore.getState()),
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-engineering-route-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const upload = async (file: File) => {
    const progress = parseBackup(await file.text());
    setHasError(!progress);
    if (progress) loadBackup(progress);
  };

  return { download, upload, hasError };
}
