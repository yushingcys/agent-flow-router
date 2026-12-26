import { z } from "zod";

/** GET /yandex/images query (https://litescrape.com/docs/yandex-images, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zYandexImagesQuery = z.object({
    yandex_domain: z.enum([
        "yandex.com",
        "yandex.ru",
        "yandex.by",
        "yandex.kz",
        "yandex.uz",
        "yandex.com.tr",
    ]).describe("Yandex domain to search. Default 'yandex.com'.").optional(),
    family_mode: z.union([z.literal(0), z.literal(1), z.literal(2)]).describe(
        "Safe search: 0 off, 1 moderate, 2 strict. Default 1.",
    ).optional(),
    p: z.number().int().min(0).describe(
        "Page number, starting at zero. Default 0.",
    ).optional(),
    text: z.string().min(1).describe(
        "Image search query; optional when url is provided.",
    ).optional(),
    width: z.number().int().gt(0).describe(
        "Exact image width; requires height.",
    ).optional(),
    height: z.number().int().gt(0).describe(
        "Exact image height; requires width.",
    ).optional(),
    file_type: z.enum(["jpg", "png", "gifan"]).describe("Image file type.")
        .optional(),
    color: z.enum([
        "color",
        "gray",
        "red",
        "orange",
        "yellow",
        "cyan",
        "green",
        "blue",
        "violet",
        "white",
        "black",
    ]).describe("Image color filter.").optional(),
    orientation: z.enum(["horizontal", "vertical", "square"]).describe(
        "Image orientation.",
    ).optional(),
    image_type: z.enum(["photo", "clipart", "lineart", "demotivator", "face"])
        .describe("Image content type.").optional(),
    site: z.string().describe("Limit images to this source website.")
        .optional(),
    recent: z.boolean().describe(
        "Only images appearing in the last seven days. Default false.",
    ).optional(),
    url: z.string().describe("Image URL for reverse image search.").optional(),
    crop: z.string().describe(
        "Crop coordinates: left;top;right;bottom, each between 0 and 1.",
    ).optional(),
    crop_id: z.string().describe(
        "ID of an image section from a previous reverse image search. Cannot be combined with crop.",
    ).optional(),
    tab: z.enum(["about", "similar"]).describe("Reverse image search tab.")
        .optional(),
}).strict();
