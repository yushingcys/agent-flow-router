import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zFidgetCollapsibleBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Collapsible Fidget",
        summary: "Turn a photo into a 3D-printable collapsible fidget toy.",
        description:
            "Turn the silhouette in a photo into nested rings that print " +
            "in place, collapse flat and stretch out again. One stage, " +
            "no prototype. 6 credits.",
        docsUrl: "https://docs.meshy.ai/api/creative-lab-fidget-collapsible",
        categories: ["3d-generation"],
        notes: [
            "Works best on a subject with one clear, closed outline; busy " +
            "or very thin shapes can fail (refunded).",
        ],
    },
    request: { method: "POST", path: "/creative-lab/fidget-collapsible/v1" },
    input: { schema: { body: zFidgetCollapsibleBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "fidget",
            consumes: { credit: "default", amount: 6 },
        },
    },
});
