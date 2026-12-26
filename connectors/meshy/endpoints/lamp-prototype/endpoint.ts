import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zLampPrototypeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Lamp Prototype",
        summary:
            "Turn a photo into a concept image of a 3D-printable lampshade (stage one of two).",
        description: "Turn a photo into a matte-white concept image and a 3D " +
            "lampshade model. Pass the returned id to Lamp Build as " +
            "input_task_id. 30 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-lamp",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/creative-lab/lamp/v1/prototype" },
    input: { schema: { body: zLampPrototypeBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "prototype",
            consumes: { credit: "default", amount: 30 },
        },
    },
});
