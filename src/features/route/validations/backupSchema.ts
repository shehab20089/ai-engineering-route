import { z } from "zod";

export const MIN_HOURS = 1;
export const MAX_HOURS = 40;

export const progressSchema = z.object({
  done: z.record(z.string(), z.boolean()),
  criteria: z.record(z.string(), z.boolean()),
  notes: z.record(z.string(), z.string()),
  links: z.record(z.string(), z.string()),
  restored: z.array(z.string()),
  hoursPerWeek: z.number().int().min(MIN_HOURS).max(MAX_HOURS),
});

export const backupSchema = z.object({
  app: z.literal("ai-engineering-route"),
  version: z.literal(1),
  progress: progressSchema,
});

export type Progress = z.infer<typeof progressSchema>;
export type Backup = z.infer<typeof backupSchema>;

/** Returns null when the text isn't a backup made by this site. */
export function parseBackup(text: string): Progress | null {
  try {
    const result = backupSchema.safeParse(JSON.parse(text));
    return result.success ? result.data.progress : null;
  } catch {
    return null;
  }
}
