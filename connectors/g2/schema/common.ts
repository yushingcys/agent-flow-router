import { z } from "zod";

export const zProductPath = z.object({
    product_id: z.string().min(1).describe(
        "G2 product UUID or slug, e.g. salesforce-sales-cloud.",
    ),
}).strict();

/** Cursor paging, shared by every list endpoint. */
export const pageFields = {
    "page[size]": z.number().int().min(1).max(250).describe(
        "Records per page, 1-250 (vendor default 25).",
    ).optional(),
    "page[after]": z.string().min(1).describe(
        "Cursor for the next page, from links.next.",
    ).optional(),
    "page[before]": z.string().min(1).describe(
        "Cursor for the previous page, from links.prev.",
    ).optional(),
};

const zDateTime = z.iso.datetime({ offset: true });
export const updatedFields = {
    "filter[updated_at_gt]": zDateTime.describe("Updated after this date-time.")
        .optional(),
    "filter[updated_at_lt]": zDateTime.describe(
        "Updated before this date-time.",
    ).optional(),
};
export const createdFields = {
    "filter[created_at_gt]": zDateTime.describe("Created after this date-time.")
        .optional(),
    "filter[created_at_lt]": zDateTime.describe(
        "Created before this date-time.",
    ).optional(),
};

/** A comma-separated subset of a documented value list. */
export const zCommaList = (what: string, values: readonly string[]) =>
    z.string().regex(
        new RegExp(`^(${values.join("|")})(,(${values.join("|")}))*$`),
    ).describe(what + " Comma-separated: " + values.join(", ") + ".");
