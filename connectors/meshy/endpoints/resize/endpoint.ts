import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zResizeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Resize",
        summary: "Scale a 3D model to a real-world size.",
        description:
            "Scale a finished Meshy task or your own model to a height or " +
            "a longest side in meters, or let Meshy estimate the " +
            "real-world height. Can also just move the origin. Returns a " +
            "GLB for tasks and the same format for your own file. 1 " +
            "credit.",
        docsUrl: "https://docs.meshy.ai/api/v2/resize",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
            "Send one of resize_height, resize_longest_side and " +
            "auto_size, or origin_at alone.",
        ],
    },
    request: { method: "POST", path: "/v2/resize" },
    input: { schema: { body: zResizeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "resize",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
