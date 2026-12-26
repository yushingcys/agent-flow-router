import { defineEndpoint } from "@shared/core";
import { countImage, imageModel } from "../../schema/images.ts";
import { zTextToImageBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Text to Image",
        summary:
            "Generate an image made to become a 3D model, optionally as a multi-view set.",
        description: "Draw an object or character from a prompt with a Nano " +
            "Banana or GPT Image model, on a transparent background, in an A " +
            "or T pose, or as front, side and back views. Pass the returned " +
            "id to Image to 3D or Multi-Image to 3D as input_task_id. " +
            "Credits per request: nano-banana and nano-banana-2-lite 3, " +
            "nano-banana-2-1 and nano-banana-3 4, nano-banana-2 6, " +
            "nano-banana-pro and the GPT Image models 9.",
        docsUrl: "https://docs.meshy.ai/api/v2/text-to-image",
        categories: ["image-generation", "3d-generation"],
    },
    request: { method: "POST", path: "/v2/text-to-image" },
    input: { schema: { body: zTextToImageBody } },
    usage: {
        model: imageModel(9),
        estimate: countImage,
        evidence: countImage,
    },
});
