// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Indeed Jobs",
        summary:
            "Search Indeed job listings by keyword, location, and country, with up to 20 normalized job records per request.",
        description:
            "Search Indeed job listings by keyword, location, and country, with up to 20 normalized job records per request.",
        docsUrl: "https://getanyapi.com/api/indeed/jobs",
        categories: ["jobs"],
    },
    endpoint: "/indeed.jobs",
    request: { method: "POST", path: "/v1/run/indeed.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00125 },
            label: "request",
        },
    },
});
