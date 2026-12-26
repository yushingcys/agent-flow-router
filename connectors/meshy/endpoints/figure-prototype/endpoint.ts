import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrototypeBody } from "../../schema/creative-lab.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Figure Prototype",
        summary:
            "Turn a photo into a concept image of a chibi-style 3D-printable figurine (stage one of two).",
        description:
            "Draw a concept image of a chibi-style 3D-printable figurine " +
            "from a photo, so you can check the design before paying for " +
            "the 3D build. Pass the returned id to Figure Build as " +
            "input_task_id. 6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-figure",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/creative-lab/figure/v1/prototype" },
    input: { schema: { body: zPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
