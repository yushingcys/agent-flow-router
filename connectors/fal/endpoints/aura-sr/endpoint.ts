import { defineEndpoint } from "@shared/core";
import {
    countComputeSeconds,
    estimateComputeSeconds,
    perComputeSecond,
} from "../../schema/compute.ts";
import { zAuraSrBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AuraSR",
        summary: "Fast 4x upscaling, best on AI-generated images.",
        description: "Enlarge an image four times per side with a single " +
            "fast pass that stays close to the source. Made for generated " +
            "images and clean graphics; use Clarity for noisy photos. " +
            "Billed per second of A100 GPU time.",
        docsUrl: "https://fal.ai/models/fal-ai/aura-sr",
        categories: ["image-enhancement"],
        notes: [
            "The price depends on run time, so there is no hold: the bill " +
            "is the inference time fal reports.",
        ],
    },
    request: { method: "POST", path: "/fal-ai/aura-sr" },
    input: { schema: { body: zAuraSrBody } },
    usage: {
        model: perComputeSecond,
        estimate: estimateComputeSeconds,
        evidence: countComputeSeconds,
    },
});
