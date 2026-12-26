import { z } from "zod";

/** `GET /v2/animations/library` query (v2 OpenAPI, 2026-12-25). */
export const zAnimationsLibraryQuery = z.object({
    search: z.string().describe(
        "Text the animation's name or key contains, ignoring case.",
    ).optional(),
    category: z.string().describe(
        "Exact category, such as DailyActions, WalkAndRun, Fighting, " +
            "BodyMovements or Dancing.",
    ).optional(),
    sub_category: z.string().describe(
        "Exact subcategory, such as Walking or Interacting.",
    ).optional(),
    action_ids: z.string().regex(/^\d+(,\d+){0,199}$/, "comma-separated ids")
        .describe("Up to 200 comma-separated action ids, such as 28,92.")
        .optional(),
}).strict();
