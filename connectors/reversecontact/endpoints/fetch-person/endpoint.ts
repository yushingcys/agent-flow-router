import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonRef } from "../../schema/common.ts";

/** POST /v2/fetch/persons - a person from saved data. */
export default defineEndpoint({
    meta: {
        displayName: "Fetch Person",
        summary: "Get a person's full LinkedIn profile from saved data.",
        description:
            "Read a person's full profile from Reverse Contact's saved " +
            "data by LinkedIn URL or Reverse Contact id. Instant and the " +
            "cheapest read. For a copy scraped now use " +
            "/v2/fetch/persons/live; to see how fresh the saved copy is, " +
            "use the free /v2/fetch/persons/check.",
        docsUrl: "https://docs.reversecontact.com/endpoints/fetch-profile",
        categories: ["people-enrichment", "linkedin"],
        notes: [
            "1 credit when the person is found; a miss (404) is free.",
        ],
    },
    request: { method: "POST", path: "/v2/fetch/persons" },
    input: { schema: { body: zPersonRef } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "people found",
            description: "a person found in saved data",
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
