import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zModelEditBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Model Edit",
        summary:
            "Change the shape of an untextured 3D model with one sentence.",
        description:
            "Add, remove, enlarge or reshape a part of an untextured " +
            "model by describing the change, optionally limited to " +
            "selected faces and guided by reference images. Returns a new " +
            "untextured GLB. 20 credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/model-edit",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
            "The result has new face indices, so select faces again " +
            "before the next edit.",
        ],
    },
    request: { method: "POST", path: "/v2/model-edit" },
    input: { schema: { body: zModelEditBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "model edit",
            consumes: { credit: "default", amount: 20 },
        },
    },
});
