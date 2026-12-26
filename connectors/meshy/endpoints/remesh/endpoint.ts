import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zRemeshBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Remesh",
        summary:
            "Rebuild a 3D model's mesh at a target face count and topology.",
        description:
            "Rebuild the mesh of a finished Meshy task or your own model " +
            "as clean triangles or quads at 100 to 300000 faces, and " +
            "export it in up to seven formats including Blender. 5 " +
            "credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/remesh",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
        ],
    },
    request: { method: "POST", path: "/v2/remesh" },
    input: { schema: { body: zRemeshBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "remesh",
            consumes: { credit: "default", amount: 5 },
        },
    },
});
