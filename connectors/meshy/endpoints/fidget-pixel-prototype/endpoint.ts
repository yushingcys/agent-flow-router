import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFidgetPixelPrototypeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Pixel Fidget Prototype",
        summary:
            "Turn a photo into a concept image of a 3D-printable pixel-art fidget board (stage one of two).",
        description:
            "Draw a concept image of a 3D-printable pixel-art fidget " +
            "board from a photo, so you can check the design before " +
            "paying for the 3D build. Pass the returned id to Pixel " +
            "Fidget Build as input_task_id. 6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-fidget-pixel",
        categories: ["3d-generation"],
    },
    request: {
        method: "POST",
        path: "/creative-lab/fidget-pixel/v1/prototype",
    },
    input: { schema: { body: zFidgetPixelPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
