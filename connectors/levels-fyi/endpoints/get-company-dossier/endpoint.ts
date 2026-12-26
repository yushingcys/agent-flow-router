import { defineEndpoint } from "@shared/core";
import { zDossierPath } from "./schema/inputs.ts";

/** GET /v1/api/competitive-intel/companies/{companySlug}/dossier - the brief. */
export default defineEndpoint({
    meta: {
        displayName: "Get Company Pay and Benefits Brief",
        summary:
            "Get a written brief on how a company pays: equity, benefits, " +
            "levels, hiring.",
        description:
            "Read the synthesized brief on one company as markdown with a " +
            "heading per topic: compensation philosophy, equity, " +
            "benefits, leveling, hiring, negotiation, organizational " +
            "health and recent timeline, with citations and a confidence " +
            "level for each.",
        notes: [
            "Needs a Competitive Intelligence subscription that covers " +
            "the company; otherwise the API answers 403.",
            "60 requests per minute.",
        ],
    },
    request: {
        method: "GET",
        path: "/competitive-intel/companies/{companySlug}/dossier",
    },
    input: { schema: { pathParams: zDossierPath } },
});
