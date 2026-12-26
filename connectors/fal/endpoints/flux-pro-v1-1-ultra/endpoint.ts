import { defineEndpoint } from "@shared/core";
import { countImages, estimateImages, perImage } from "../../schema/flux.ts";
import { zFluxUltraBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX1.1 [pro] ultra",
        summary: "Photoreal text-to-image at up to 2K, $0.06 per image.",
        description:
            "Generate high-resolution, photoreal images from a prompt " +
            "with Black Forest Labs FLUX1.1 [pro] ultra. raw mode gives " +
            "a candid, less processed look, and a reference image can " +
            "steer the composition. $0.06 per image.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-pro/v1.1-ultra",
        categories: ["image-generation"],
        notes: ["NSFW output comes back flagged in has_nsfw_concepts."],
    },
    request: { method: "POST", path: "/fal-ai/flux-pro/v1.1-ultra" },
    input: {
        schema: {
            body: zFluxUltraBody.extend({
                num_images: zFluxUltraBody.shape.num_images.unwrap().default(1),
            }),
        },
    },
    usage: {
        model: perImage(0.06),
        estimate: estimateImages,
        evidence: countImages,
    },
});
