import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextMaxTextBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [max] Text to Image",
        summary:
            "Generate an image from text with FLUX.1 Kontext [max], $0.08 per image.",
        description:
            "The stronger Kontext tier for text-to-image, with better " +
            "prompt adherence and typography. $0.08 per image.",
        docsUrl:
            "https://fal.ai/models/fal-ai/flux-pro/kontext/max/text-to-image",
        categories: ["image-generation"],
        notes: ["NSFW output comes back flagged in has_nsfw_concepts."],
    },
    request: {
        method: "POST",
        path: "/fal-ai/flux-pro/kontext/max/text-to-image",
    },
    input: {
        schema: {
            body: zKontextMaxTextBody.extend({
                num_images: zKontextMaxTextBody.shape.num_images.unwrap()
                    .default(1),
            }),
        },
    },
    usage: {
        model: perImage(0.08),
        estimate: estimateImages,
        evidence: countImages,
    },
});
