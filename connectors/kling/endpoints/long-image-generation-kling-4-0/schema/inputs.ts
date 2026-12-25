import { z } from "zod";
import { promptItem } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    zFlagshipImageUrl,
    zMediaHandle,
} from "../../../schema/flagship.ts";

/** `POST /long-image-generation/kling-4.0` body, the vendor mirror (D25).
 *  Docs https://kling.ai/document-api/api/image/4-0/long-image-generation. */
export const zLongImageGenerationKling40Body = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(166_000, FLAGSHIP_PROMPT(166_000, 71_000)),
            z.object({
                type: z.enum([
                    "refer_image",
                    "style_refer_image",
                    "subject_refer_image",
                ]).describe(
                    "refer_image: product photos for skill ecommerce (1-3, " +
                        "required). style_refer_image / subject_refer_image: " +
                        "look and subject for skill webpage (at most one " +
                        "each).",
                ),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
        ]),
    ).min(1).max(4).describe(
        "One prompt item (required) and the reference images the skill " +
            "takes, each billed.",
    ),
    settings: z.object({
        skill: z.enum(["ecommerce", "webpage"]).describe(
            "ecommerce: a product detail page. webpage: a web page design.",
        ),
        length: z.enum(["short", "medium", "long"]).describe(
            "Length of an ecommerce page; selects its rate. Not used for " +
                "webpage. Kling defaults to medium.",
        ).optional(),
        resolution: z.enum(["1k", "2k"]).describe(
            "Output resolution. Selects the rate. Kling defaults to 1k.",
        ).optional(),
    }).strict(),
}).strict();
