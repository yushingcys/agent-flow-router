import { defineEndpoint } from "@shared/core";
import { countImage, imageModel } from "../../schema/images.ts";
import { zImageToImageBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Image to Image",
        summary:
            "Edit or restyle 1 to 5 reference images, ready to become a 3D model.",
        description: "Rework reference images from a prompt with a Nano " +
            "Banana or GPT Image model, on a transparent background or as " +
            "front, side and back views. Pass the returned id to Image to 3D " +
            "or Multi-Image to 3D as input_task_id. Credits per request: " +
            "nano-banana and nano-banana-2-lite 3, nano-banana-2-1 and " +
            "nano-banana-3 4, nano-banana-2 6, nano-banana-pro 9, the GPT " +
            "Image models 12.",
        docsUrl: "https://docs.meshy.ai/api/v2/image-to-image",
        categories: ["image-generation", "3d-generation"],
        notes: [
            "Send reference_image_urls or input_task_id. With both, Meshy " +
            "uses input_task_id; with neither, it refuses the request (free).",
        ],
    },
    request: { method: "POST", path: "/v2/image-to-image" },
    input: { schema: { body: zImageToImageBody } },
    usage: {
        model: imageModel(12),
        estimate: countImage,
        evidence: countImage,
    },
});
