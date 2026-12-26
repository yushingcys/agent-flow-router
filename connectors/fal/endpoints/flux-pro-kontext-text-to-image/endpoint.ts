import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextTextBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [pro] Text to Image",
        summary:
            "Generate an image from text with FLUX.1 Kontext [pro], $0.04 per image.",
        description:
            "Make a first image from a prompt with the same model that " +
            "will edit it, so follow-up Kontext edits keep its style. " +
            "$0.04 per image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/kontext/text-to-image",
        categories: ["image-generation"],
        notes: ["NSFW output comes back flagged in has_nsfw_concepts."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/kontext/text-to-image" },
    input: {
        schema: {
            body: zKontextTextBody.extend({
                num_images: zKontextTextBody.shape.num_images.unwrap().default(
                    1,
                ),
            }),
        },
    },
    usage: {
        model: perImage(0.04),
        estimate: estimateImages,
        evidence: countImages,
    },
});
