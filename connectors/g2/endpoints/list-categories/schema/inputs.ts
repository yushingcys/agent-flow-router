import { z } from "zod";
import {
    createdFields,
    pageFields,
    updatedFields,
    zCommaList,
} from "../../../schema/common.ts";

const zText = z.string().min(1);

/** GET /api/v2/categories query. */
export const zCategoriesQuery = z.object({
    "filter[name_cont]": zText.describe("Part of the category name.")
        .optional(),
    "filter[name_eq]": zText.describe("Exact category name.").optional(),
    "filter[slug_cont]": zText.describe("Part of the category slug.")
        .optional(),
    "filter[slug_eq]": zText.describe("Exact category slug, e.g. crm.")
        .optional(),
    ...createdFields,
    ...updatedFields,
    "fields[categories]": zCommaList("Only these category fields.", [
        "uuid",
        "name",
        "slug",
        "description",
        "updated_at",
    ]).optional(),
    include: zCommaList("Related records to add.", [
        "products",
        "children",
        "ancestors",
        "descendants",
        "parent",
    ]).optional(),
    ...pageFields,
}).strict();
