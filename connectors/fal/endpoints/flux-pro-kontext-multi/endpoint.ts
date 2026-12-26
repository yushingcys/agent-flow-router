import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextMultiBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [pro] Multi",
        summary:
            "Edit or combine several images with one instruction, $0.04 per image.",
        description: "Use more than one source picture in a single edit, for " +
            "example to place a product from one photo into the scene " +
            "of another. $0.04 per image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/kontext/multi",
        categories: ["image-generation"],
        notes: ["fal labels this endpoint experimental."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/kontext/multi" },
    input: {
        schema: {
            body: zKontextMultiBody.extend({
                num_images: zKontextMultiBody.shape.num_images.unwrap().default(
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
