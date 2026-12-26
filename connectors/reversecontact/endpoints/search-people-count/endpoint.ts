import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSearchPeopleCountBody } from "./schema/inputs.ts";

/** POST /v2/search/people/count - how many people match. */
export default defineEndpoint({
    meta: {
        displayName: "Count People",
        summary: "Count the people a search would match, free.",
        description: "Count the profiles matching the same filters as " +
            "/v2/search/people without returning them, so you can size " +
            "and refine an audience before paying for results.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-people-count",
        categories: ["people-enrichment"],
    },
    request: { method: "POST", path: "/v2/search/people/count" },
    input: { schema: { body: zSearchPeopleCountBody } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
