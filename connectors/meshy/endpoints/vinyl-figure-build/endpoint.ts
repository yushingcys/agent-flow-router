import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBuildBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Vinyl Figure Build",
        summary:
            "Build the 3D model of a big-head vinyl-toy style figure from its prototype (stage two of two).",
        description:
            "Turn the prototype image into a textured 3D vinyl-style " +
            "figure. 30 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-vinyl-figure",
        categories: ["3d-generation"],
    },
    request: { method: "POST", path: "/creative-lab/vinyl-figure/v1/build" },
    input: { schema: { body: zBuildBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "build",
            consumes: { credit: "default", amount: 30 },
        },
    },
});
