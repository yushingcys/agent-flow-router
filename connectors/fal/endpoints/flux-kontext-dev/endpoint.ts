import { defineEndpoint } from "@shared/core";
import { countMegapixels, perMegapixel } from "../../schema/megapixels.ts";
import { zFluxKontextDevBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "FLUX.1 Kontext [dev]",
        summary:
            "Edit an image with the open-weight Kontext model, $0.025 per megapixel.",
        description: "The open-weight FLUX.1 Kontext model for " +
            "instruction-based image editing, with control over steps, " +
            "guidance and speed that the pro tiers hide. Suited to bulk " +
            "edits. $0.025 per output megapixel.",
        docsUrl: "https://fal.ai/models/fal-ai/flux-kontext/dev",
        categories: ["image-generation"],
        notes: [
            "Images the safety checker flags come back black.",
            "The hold prices one megapixel per image, close to the model's " +
            "native size; the bill is the returned size.",
        ],
    },
    request: { method: "POST", path: "/fal-ai/flux-kontext/dev" },
    input: {
        schema: {
            body: zFluxKontextDevBody.extend({
                num_images: zFluxKontextDevBody.shape.num_images.unwrap()
                    .default(1),
            }),
        },
    },
    usage: {
        model: perMegapixel(0.025),
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.num_images },
        }),
        evidence: countMegapixels,
    },
});
