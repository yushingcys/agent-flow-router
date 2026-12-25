import { defineEndpoint } from "@shared/core";
import { z } from "zod";
import {
    estimateImage,
    evidenceImage,
    startEdit,
    tokenModel,
    zComplexity,
    zEditFields,
    zMarkup,
    zQuality25,
} from "../../schema/images.ts";

export default defineEndpoint({
    endpoint: "/v1/image/gpt-image-2.6-sunburst-edit",
    meta: {
        displayName: "Edit Image (GPT Image 2.6 Sunburst)",
        summary:
            "Edit or compose up to 16 reference images with GPT Image 2.6 Sunburst.",
        description:
            "Edit an image, or compose a new one from up to 16 reference " +
            "images, with a natural-language instruction using GPT Image " +
            "2.6 Sunburst: the GPT Image model for detailed visual work: " +
            "dense compositions, text and precise edits; five quality tiers " +
            "up to max and a separate complexity setting. Point at the " +
            "change with an inpainting mask or a drawn markup layer. Images " +
            "go in as public https:// URLs or base64 files. Returns the " +
            "result base64-encoded in `data[].b64_json` with the echoed " +
            "size, quality, background and token usage.",
        docsUrl:
            "https://developers.openai.com/api/docs/guides/image-generation#edit-images",
    },
    request: { method: "POST", path: "/v1/images/edits" },
    input: {
        schema: {
            body: z.object({
                ...zEditFields,
                model: z
                    .enum(["gpt-image-2.6-sunburst"])
                    .describe(
                        "gpt-image-2.6-sunburst (OpenAI lists no dated snapshot).",
                    )
                    .default("gpt-image-2.6-sunburst"),
                quality: zQuality25.optional(),
                complexity: zComplexity.optional(),
                markup: zMarkup.optional(),
            }).strict(),
        },
    },
    lifecycle: { start: startEdit },
    usage: {
        model: tokenModel,
        estimate: estimateImage,
        evidence: evidenceImage,
    },
});
