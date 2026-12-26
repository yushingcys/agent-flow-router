import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zRiggingBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Rigging",
        summary: "Add a skeleton to a humanoid or four-legged 3D character.",
        description:
            "Rig a character so it can be animated. Bipeds take one of " +
            "nine skeleton templates (Mixamo, Unreal, Unity, Blender " +
            "Rigify and more) and optional finger bones. Returns the " +
            "rigged GLB and FBX plus walking and running clips. Pass the " +
            "returned id to Animate Character as rig_task_id. 5 credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/rigging",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
            "Over 380000 triangles is refused: remesh to 300000 faces or " +
            "fewer first.",
        ],
    },
    request: { method: "POST", path: "/v2/rigging" },
    input: { schema: { body: zRiggingBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "rig",
            consumes: { credit: "default", amount: 5 },
        },
    },
});
