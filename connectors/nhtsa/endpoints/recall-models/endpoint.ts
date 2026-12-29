import { defineEndpoint } from "@shared/core";
import { zRecallModelsQuery } from "./schema/inputs.ts";

/** GET /products/vehicle/models */
export default defineEndpoint({
    meta: {
        displayName: "Models with Car Recalls",
        summary:
            "List a car make's models that have US recalls in a model year.",
        description:
            "List the models of a make that have US safety recalls in a " +
            "model year, under the exact names NHTSA uses. Use a name from " +
            "here as `model` in `nhtsa#recalls/by-vehicle`.",
        docsUrl: "https://www.nhtsa.gov/nhtsa-datasets-and-apis",
        categories: ["government-data"],
        notes: ["The same name can appear more than once."],
    },
    endpoint: "/recalls/models",
    request: { method: "GET", path: "/products/vehicle/models" },
    input: {
        schema: {
            queryParams: zRecallModelsQuery.extend({
                issueType: zRecallModelsQuery.shape.issueType.default("r"),
            }),
        },
    },
});
