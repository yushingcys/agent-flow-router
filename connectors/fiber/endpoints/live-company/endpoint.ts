import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zLiveCompanyBody } from "./schema/inputs.ts";

/** POST /v1/linkedin-live-fetch/company/single - a company page read now. */
export default defineEndpoint({
    meta: {
        displayName: "Live LinkedIn Company Page",
        summary: "Fetch a company's LinkedIn page live from a slug, " +
            "organization id or URL.",
        description:
            "Read one LinkedIn company page at the time of the request: " +
            "description, employee and follower counts, founding year, " +
            "industries, locations, specialties, website and domain, with " +
            "optional headcount history.",
        docsUrl: "https://api.fiber.ai/ai-docs/companyLiveEnrich.md",
        categories: ["linkedin", "company-enrichment"],
        notes: [
            "2 credits per company fetched; a company that does not exist " +
            "answers 404 and is not billed.",
            "output.isCached404 is true when LinkedIn no longer has the " +
            "page and saved data was returned.",
        ],
    },
    request: { method: "POST", path: "/linkedin-live-fetch/company/single" },
    input: { schema: { body: zLiveCompanyBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "company fetched",
            consumes: { credit: "default", amount: 2 },
        },
    },
});
