import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrintAnalyzeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Analyze Printability",
        summary: "Check whether a 3D model can be 3D printed, and why not.",
        description: "Check a finished Meshy task or your own model for the " +
            "problems that ruin a print, including walls too thin for " +
            "your printer at the size you plan. Returns a verdict with " +
            "the measurements. Free.",
        docsUrl: "https://docs.meshy.ai/api/v2/analyze-printability",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
            "With no size given, the print is judged at 150 mm tall.",
        ],
    },
    request: { method: "POST", path: "/v2/print/analyze" },
    input: { schema: { body: zPrintAnalyzeBody } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
