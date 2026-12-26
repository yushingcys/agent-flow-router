import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBuildBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Keycap Build",
        summary:
            "Build the 3D model of a full-color mechanical-keyboard keycap from its prototype (stage two of two).",
        description:
            "Turn one prototype design into a textured keycap on a Cherry " +
            "MX 1u base. Typically takes 3 to 7 minutes. 50 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-keycap",
        categories: ["3d-generation"],
        notes: [
            "candidate_id comes from the candidate_ids array of the " +
            "prototype result.",
        ],
    },
    request: { method: "POST", path: "/creative-lab/keycap/v1/build" },
    input: { schema: { body: zBuildBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "build",
            consumes: { credit: "default", amount: 50 },
        },
    },
});
