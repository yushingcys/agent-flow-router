import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zPersonRef } from "../../schema/common.ts";

/** POST /v2/fetch/persons/check - whether a person is saved, and how fresh. */
export default defineEndpoint({
    meta: {
        displayName: "Check Person Availability",
        summary:
            "Check whether a person is in saved data and when it was last " +
            "updated, free.",
        description:
            "Tell whether a person exists in Reverse Contact's saved data " +
            "and when it was last fetched, without returning the profile. " +
            "Use it to choose between /v2/fetch/persons and " +
            "/v2/fetch/persons/live.",
        docsUrl: "https://docs.reversecontact.com/endpoints/check-person",
        categories: ["people-enrichment", "linkedin"],
    },
    request: { method: "POST", path: "/v2/fetch/persons/check" },
    input: { schema: { body: zPersonRef } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
