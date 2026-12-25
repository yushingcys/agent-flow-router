import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zUvUnwrapBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy UV Unwrap",
        summary: "Generate a clean UV layout for a 3D model.",
        description:
            "Give a finished Meshy task or your own GLB a new UV layout, " +
            "ready for texture painting or baking. Returns a GLB. 5 " +
            "credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/uv-unwrap",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
        ],
    },
    request: { method: "POST", path: "/v2/uv-unwrap" },
    input: { schema: { body: zUvUnwrapBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "UV unwrap",
            consumes: { credit: "default", amount: 5 },
        },
    },
});
