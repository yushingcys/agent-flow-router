import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBuildBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Fridge Magnet Build",
        summary:
            "Build the 3D model of a 3D-printable fridge magnet with a colored relief from its prototype (stage two of two).",
        description:
            "Turn the prototype image into a printable magnet: a colored " +
            "depth relief on a 2 mm base with a flat back to glue the " +
            "magnet to. Returns one GLB, OBJ or zip. 30 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-fridge-magnet",
        categories: ["3d-generation"],
        notes: ["size_mm, curve_param and relief_scale read 0 as the default."],
    },
    request: { method: "POST", path: "/creative-lab/fridge-magnet/v1/build" },
    input: { schema: { body: zBuildBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "build",
            consumes: { credit: "default", amount: 30 },
        },
    },
});
