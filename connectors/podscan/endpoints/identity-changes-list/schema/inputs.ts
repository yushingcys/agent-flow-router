import { z } from "zod";

/** GET /identity-changes */
export const zQueryParams = z.strictObject({
    cursor: z.string().max(64).describe("`next_cursor` from the previous call.")
        .optional(),
    since: z.string().regex(
        /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d{1,6})?)?(Z|[+-]\d{2}:?\d{2})?)?$/,
    ).describe("Changes since this ISO 8601 date or time.").optional(),
    change_types: z.string().max(255).describe(
        "Change types to keep, like merge, unmerge, split, id_changed or " +
            "reassigned.",
    ).optional(),
    subject_types: z.string().max(255).describe("Record types to keep.")
        .optional(),
    subject_id: z.string().max(64).describe(
        "Only changes to this pd_, ep_, en_ or pb_ id.",
    ).optional(),
    per_page: z.number().int().min(1).describe("Results per page.").optional(),
});
