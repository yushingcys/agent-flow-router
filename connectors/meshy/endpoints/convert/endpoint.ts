import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zConvertBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Convert",
        summary:
            "Convert a 3D model into GLB, OBJ, FBX, STL, USDZ, BLEND or 3MF.",
        description:
            "Convert a finished Meshy task or your own model into any set " +
            "of GLB, OBJ, FBX, STL, USDZ, Blender and 3MF files in one " +
            "call. 1 credit whatever the number of formats.",
        docsUrl: "https://docs.meshy.ai/api/v2/convert",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
        ],
    },
    request: { method: "POST", path: "/v2/convert" },
    input: { schema: { body: zConvertBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "conversion",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
