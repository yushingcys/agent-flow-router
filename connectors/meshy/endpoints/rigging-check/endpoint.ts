import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zRiggingCheckBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Rigging Check",
        summary: "Check whether a 3D model can be rigged and animated.",
        description: "Judge a finished Meshy model before paying for a rig. " +
            "Returns whether it is riggable and animatable, which " +
            "animation_type fits, and the reasons when it is not. 1 " +
            "credit.",
        docsUrl: "https://docs.meshy.ai/api/v2/rigging-check",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/v2/rigging/check" },
    input: { schema: { body: zRiggingCheckBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "check",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
