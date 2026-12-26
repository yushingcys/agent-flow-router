import { z } from "zod";
import { promptItem } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    zFlagshipImageUrl,
    zMediaHandle,
} from "../../../schema/flagship.ts";

/** `POST /image-generation/kling-4.0` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/image/4-0/image-generation. */
export const zImageGenerationKling40Body = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(50_000, FLAGSHIP_PROMPT(50_000, 21_000)),
            z.object({
                type: z.literal("refer_image"),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
        ]),
    ).min(1).max(11).describe(
        "One prompt item (required) and up to 10 refer_image items, each " +
            "billed. Omit the images for text-to-image.",
    ),
    settings: z.object({
        result_type: z.enum(["single", "series"]).describe(
            "single: `n` independent images. series: one set of related " +
                "images, `series_amount` long. Kling defaults to single.",
        ).optional(),
        n: z.number().int().min(1).max(9).describe(
            "Independent images to generate (1-9, default 1). Ignored for " +
                "a series.",
        ).optional(),
        series_amount: z.union([
            z.number().int().min(2).max(10),
            z.literal("auto"),
        ]).describe(
            "Images in the series (2-10, default 4), or auto to let the " +
                "model choose 2-10. Ignored for single images.",
        ).optional(),
        resolution: z.enum(["2k", "4k", "8k"]).describe(
            "Output resolution. Selects the per-image rate. Kling defaults " +
                "to 2k.",
        ).optional(),
        aspect_ratio: z.enum([
            "16:9",
            "9:16",
            "1:1",
            "4:3",
            "3:4",
            "3:2",
            "2:3",
            "21:9",
            "auto",
        ]).describe(
            "Aspect ratio (width:height). auto (Kling's default) follows " +
                "the input.",
        ).optional(),
    }).strict().optional(),
}).strict();
