import { defineEndpoint } from "@shared/core";
import {
    countComputeSeconds,
    estimateComputeSeconds,
    perComputeSecond,
} from "../../schema/compute.ts";
import { zBirefnetBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "BiRefNet Background Removal",
        summary:
            "Remove an image's background, or return its mask, with clean edges.",
        description: "Cut the subject out of a photo as a transparent image, " +
            "with variants tuned for portraits, soft hair-like edges and " +
            "high-resolution sources. Can return the mask too. Billed per " +
            "second of A100 GPU time.",
        docsUrl: "https://fal.ai/models/fal-ai/birefnet/v2",
        categories: ["image-enhancement"],
        notes: [
            "The price depends on run time, so there is no hold: the bill " +
            "is the inference time fal reports.",
        ],
    },
    request: { method: "POST", path: "/fal-ai/birefnet/v2" },
    input: { schema: { body: zBirefnetBody } },
    usage: {
        model: perComputeSecond,
        estimate: estimateComputeSeconds,
        evidence: countComputeSeconds,
    },
});
