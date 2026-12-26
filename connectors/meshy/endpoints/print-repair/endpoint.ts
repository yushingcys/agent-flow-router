import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrintRepairBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Repair Printability",
        summary: "Repair a 3D model so it can be 3D printed.",
        description:
            "Fix the geometry of a model and thicken walls that are too " +
            "thin for your printer at the size you plan. Returns a " +
            "repaired GLB and a report; use Convert for STL or 3MF. 10 " +
            "credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/repair-printability",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
            "The print size only sets how walls are judged. The model is " +
            "not scaled: use Resize for that.",
        ],
    },
    request: { method: "POST", path: "/v2/print/repair" },
    input: { schema: { body: zPrintRepairBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "repair",
            consumes: { credit: "default", amount: 10 },
        },
    },
});
