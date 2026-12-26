import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zKontextBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [pro]",
        summary:
            "Edit an image with a plain-language instruction, $0.04 per image.",
        description:
            "Change a picture by describing the edit: swap an object, " +
            "restyle a scene, fix text, or put a character somewhere " +
            "new while keeping everything else in place. $0.04 per " + "image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/kontext",
        categories: ["image-generation"],
        notes: ["NSFW output comes back flagged in has_nsfw_concepts."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/kontext" },
    input: {
        schema: {
            body: zKontextBody.extend({
                num_images: zKontextBody.shape.num_images.unwrap().default(1),
            }),
        },
    },
    usage: {
        model: perImage(0.04),
        estimate: estimateImages,
        evidence: countImages,
    },
});
