import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanyRef } from "../../schema/common.ts";

/** POST /v2/fetch/companies - a company from saved data. */
export default defineEndpoint({
    meta: {
        displayName: "Fetch Company",
        summary: "Get a company's full LinkedIn company page from saved data.",
        description:
            "Read a company's full profile from Reverse Contact's saved " +
            "data by LinkedIn URL or Reverse Contact id. Instant and the " +
            "cheapest read. For a copy scraped now use " +
            "/v2/fetch/companies/live; to see how fresh the saved copy " +
            "is, use the free /v2/fetch/companies/check.",
        docsUrl: "https://docs.reversecontact.com/endpoints/fetch-company",
        categories: ["company-enrichment", "linkedin"],
        notes: [
            "1 credit when the company is found; a miss (404) is free.",
        ],
    },
    request: { method: "POST", path: "/v2/fetch/companies" },
    input: { schema: { body: zCompanyRef } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "companies found",
            description: "a company found in saved data",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalGet(data.output, "$.data.id")
                    ? 1
                    : 0,
            },
        }),
    },
});
