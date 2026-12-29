import { defineEndpoint } from "@shared/core";
import { zRecallsByCampaignQuery } from "./schema/inputs.ts";

/** GET /recalls/campaignNumber */
export default defineEndpoint({
    meta: {
        displayName: "Car Recall by Campaign Number",
        summary:
            "Get one US car recall by its NHTSA campaign number, with every " +
            "model and year it covers.",
        description:
            "Get one US vehicle recall by its NHTSA campaign number: how " +
            "many vehicles it may affect, the defect, the risk, the remedy " +
            "and when parts are expected. One row per model and year covered.",
        docsUrl: "https://www.nhtsa.gov/nhtsa-datasets-and-apis",
        categories: ["government-data"],
        notes: [
            "An unknown number returns an empty list.",
            "ReportReceivedDate is DD/MM/YYYY.",
        ],
    },
    endpoint: "/recalls/by-campaign",
    request: { method: "GET", path: "/recalls/campaignNumber" },
    input: { schema: { queryParams: zRecallsByCampaignQuery } },
});
