import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrototypeBody } from "../../schema/creative-lab.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Brick Figure Prototype",
        summary:
            "Turn a photo into a concept image of a brick-toy style minifigure (stage one of two).",
        description:
            "Draw a concept image of a brick-toy style minifigure from a " +
            "photo, so you can check the design before paying for the 3D " +
            "build. Pass the returned id to Brick Figure Build as " +
            "input_task_id. 6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-brick-figure",
        categories: ["3d-generation"],
    },
    request: {
        method: "POST",
        path: "/creative-lab/brick-figure/v1/prototype",
    },
    input: { schema: { body: zPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
