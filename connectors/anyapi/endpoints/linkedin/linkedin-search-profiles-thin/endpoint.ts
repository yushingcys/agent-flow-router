// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile Search (basic)",
        summary:
            "Cheap people search: name/handle, headline, VANITY profile URL, location.",
        description:
            "Cheap people search: name/handle, headline, VANITY profile URL, location. No full profile or email - for full profiles per hit use linkedin.search_profiles, add emails with linkedin.search_profiles_email.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-profiles-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_profiles_thin",
    request: { method: "POST", path: "/v1/run/linkedin.search_profiles_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.036 },
            label: "request",
        },
    },
});
