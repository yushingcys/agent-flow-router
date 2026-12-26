import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextMaxBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [max]",
        summary:
            "Highest-quality instruction-based image editing, $0.08 per image.",
        description:
            "The stronger Kontext tier for edits that need close prompt " +
            "adherence, consistent characters and legible typography. " +
            "Same inputs as Kontext [pro]. $0.08 per image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/kontext/max",
        categories: ["image-generation"],
        notes: ["NSFW output comes back flagged in has_nsfw_concepts."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/kontext/max" },
    input: {
        schema: {
            body: zKontextMaxBody.extend({
                num_images: zKontextMaxBody.shape.num_images.unwrap().default(
                    1,
                ),
            }),
        },
    },
    usage: {
        model: perImage(0.08),
        estimate: estimateImages,
        evidence: countImages,
    },
});
