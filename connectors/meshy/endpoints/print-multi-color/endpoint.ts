import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPrintMultiColorBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Multi-Color Print",
        summary: "Turn a textured 3D model into a multi-color 3MF print file.",
        description:
            "Reduce a textured model to at most 16 filament colors and " +
            "save a 3MF that opens with the matching slicer preset for " +
            "Bambu, Prusa, Creality and other printers. 10 credits.",
        docsUrl: "https://docs.meshy.ai/api/v2/multi-color-print",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of input_task_id and model_url; both or " +
            "neither is refused (free).",
        ],
    },
    request: { method: "POST", path: "/v2/print/multi-color" },
    input: { schema: { body: zPrintMultiColorBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "print file",
            consumes: { credit: "default", amount: 10 },
        },
    },
});
