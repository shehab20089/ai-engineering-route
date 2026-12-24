import { describe, expect, it } from "vitest";

import { initialProgress } from "../stores/useProgressStore";
import { parseBackup } from "./backupSchema";

describe("parseBackup", () => {
  it("reads back what the site writes", () => {
    const progress = { ...initialProgress, done: { "ts-sdk": true }, notes: { "ts-sdk": "ملاحظة" } };
    const file = JSON.stringify({ app: "ai-engineering-route", version: 1, progress });
    expect(parseBackup(file)).toEqual(progress);
  });

  it("refuses other files", () => {
    expect(parseBackup("not json")).toBeNull();
    expect(parseBackup('{"app":"something-else"}')).toBeNull();
    expect(
      parseBackup(
        JSON.stringify({
          app: "ai-engineering-route",
          version: 1,
          progress: { ...initialProgress, hoursPerWeek: 900 },
        }),
      ),
    ).toBeNull();
  });
});
