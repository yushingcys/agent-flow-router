import { z } from "zod";

/** Strale `timezone-meeting-find` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    duration_minutes: z.number().int().optional(),
    preferred_hours: z.string().describe("Preferred hours (e.g. 09:00-17:00)")
        .optional(),
    timezones: z.array(z.unknown()).describe("List of IANA timezone names"),
});
