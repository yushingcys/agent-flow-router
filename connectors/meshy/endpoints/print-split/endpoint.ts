import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrintSplitBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Auto Split",
        summary: "Split a generated 3D model into separately printable parts.",
        description: "Cut a Meshy-generated model into parts for printing, " +
            "automatically, by the parts you name, or along its color " +
            "regions, with optional connectors so they fit together. 10 " +
            "credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/auto-split",
        categories: ["3d-generation"],
        notes: [
            "If Meshy cannot understand the prompt, it splits by the " +
            "parts it sees in the reference image, still charges, and " +
            "sets prompt_ignored true.",
        ],
    },
    request: { method: "POST", path: "/v2/print/split" },
    input: { schema: { body: zPrintSplitBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "split",
            consumes: { credit: "default", amount: 10 },
        },
    },
});
