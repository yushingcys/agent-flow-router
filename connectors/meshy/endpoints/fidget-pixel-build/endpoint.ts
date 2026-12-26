import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBuildBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Pixel Fidget Build",
        summary:
            "Build the 3D model of a 3D-printable pixel-art fidget board from its prototype (stage two of two).",
        description:
            "Turn the prototype image into a board of interlocking pixel " +
            "pieces, as one multi-color 3MF file. 30 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-fidget-pixel",
        categories: ["3d-generation"],
        notes: [
            "Printing needs up to color_count plus one filaments: one per " +
            "color and one for the grey bodies.",
        ],
    },
    request: { method: "POST", path: "/creative-lab/fidget-pixel/v1/build" },
    input: { schema: { body: zBuildBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "build",
            consumes: { credit: "default", amount: 30 },
        },
    },
});
