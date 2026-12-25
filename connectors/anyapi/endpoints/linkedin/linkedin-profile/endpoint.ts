// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile",
        summary:
            "Get a LinkedIn profile by URL: name, headline, location, current job, full work experience, education, and skills for any LinkedIn member.",
        description:
            "Get a LinkedIn profile by URL: name, headline, location, current job, full work experience, education, and skills for any LinkedIn member.",
        docsUrl: "https://getanyapi.com/api/linkedin/profile",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.profile",
    request: { method: "POST", path: "/v1/run/linkedin.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00145 },
            label: "request",
        },
    },
});
