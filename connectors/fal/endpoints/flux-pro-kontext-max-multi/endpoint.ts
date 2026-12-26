import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextMaxMultiBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [max] Multi",
        summary:
            "Edit or combine several images at the highest Kontext quality, $0.08 per image.",
        description:
            "The stronger Kontext tier for edits that draw on more than " +
            "one source picture. $0.08 per image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/kontext/max/multi",
        categories: ["image-generation"],
        notes: ["fal labels this endpoint experimental."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/kontext/max/multi" },
    input: {
        schema: {
            body: zKontextMaxMultiBody.extend({
                num_images: zKontextMaxMultiBody.shape.num_images.unwrap()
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
