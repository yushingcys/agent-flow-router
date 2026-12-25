// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile Search",
        summary:
            "Search LinkedIn profiles by keyword with optional location and job-title filters.",
        description:
            "Search LinkedIn profiles by keyword with optional location and job-title filters. Each match returns a full profile record: name, headline, location, current position, work experience, education, and skills, plus the profile URL, handle, and id. For a cheaper name/headline/URL-only search use linkedin.search_profiles_thin; add emails with linkedin.search_profiles_email.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-profiles",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_profiles",
    request: { method: "POST", path: "/v1/run/linkedin.search_profiles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.09467 },
            label: "request",
        },
    },
});
