import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBuildBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Lamp Build",
        summary:
            "Build the 3D model of a 3D-printable lampshade from its prototype (stage two of two).",
        description:
            "Scale, hollow and flatten the prototype model into printable " +
            "STL parts, with an optional base for a 60 mm light fixture. " +
            "6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-lamp",
        categories: ["3d-generation"],
        notes: ["include_result_json needs output.format zip."],
    },
    request: { method: "POST", path: "/creative-lab/lamp/v1/build" },
    input: { schema: { body: zBuildBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "build",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
