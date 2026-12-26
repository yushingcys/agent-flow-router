import { defineEndpoint } from "@shared/core";
import { countMegapixels, perMegapixel } from "../../schema/megapixels.ts";
import { zClarityUpscalerBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Clarity Upscaler",
        summary:
            "Creative 1x to 4x image upscaling that adds detail, $0.03 per megapixel.",
        description: "Enlarge an image and rebuild fine detail such as skin, " +
            "hair and fabric, with a dial between staying faithful and " +
            "inventing texture. $0.03 per output megapixel.",
        docsUrl: "https://fal.ai/models/fal-ai/clarity-upscaler",
        categories: ["image-enhancement"],
        notes: [
            "The hold assumes a 1 megapixel source, since a URL's size is " +
            "unknown before the run; the bill is the returned size.",
        ],
    },
    request: { method: "POST", path: "/fal-ai/clarity-upscaler" },
    input: {
        schema: {
            body: zClarityUpscalerBody.extend({
                upscale_factor: zClarityUpscalerBody.shape.upscale_factor
                    .unwrap().default(2),
            }),
        },
    },
    usage: {
        model: perMegapixel(0.03),
        estimate: ({ data }) => ({
            counts: {
                RESULT: Math.ceil(data.input.body.upscale_factor ** 2),
            },
        }),
        evidence: countMegapixels,
    },
});
