import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zReliefBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Relief",
        summary: "Turn a photo into a bas-relief 3D model and depth map.",
        description:
            "Carve one photo into a bas-relief for 3D printing, laser " +
            "engraving or CNC, 20 to 250 mm wide, flat or bent, with or " +
            "without a base plate. Returns the model and a 16-bit depth " +
            "map. 20 credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/relief",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/v2/relief" },
    input: { schema: { body: zReliefBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "relief",
            consumes: { credit: "default", amount: 20 },
        },
    },
});
