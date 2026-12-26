import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrototypeBody } from "../../schema/creative-lab.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Keycap Prototype",
        summary:
            "Turn a photo into a concept image of a full-color mechanical-keyboard keycap (stage one of two).",
        description:
            "Draw a concept image of a full-color mechanical-keyboard " +
            "keycap from a photo, so you can check the design before " +
            "paying for the 3D build. Pass the returned id to Keycap " +
            "Build as input_task_id. 12 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-keycap",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/creative-lab/keycap/v1/prototype" },
    input: { schema: { body: zPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 12 },
        },
    },
});
