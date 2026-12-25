// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Service Provider Search",
        summary:
            "Find freelancers and service providers on LinkedIn by the service they offer (e.g. 'Web Development'), optionally in a location.",
        description:
            "Find freelancers and service providers on LinkedIn by the service they offer (e.g. 'Web Development'), optionally in a location. One call returns a page of up to 10 people, each with name, headline, location, about text, photo, profile URL, service page URL, and the list of services they offer. The profile URL can be passed to linkedin.profile for the full record.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-services",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_services",
    request: { method: "POST", path: "/v1/run/linkedin.search_services" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0026 },
            label: "request",
        },
    },
});
