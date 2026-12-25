// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Indeed Job",
        summary:
            "Fetch one Indeed job posting by URL or job key: title, employer, location, pay range, job types, benefits, apply link and the full description.",
        description:
            "Fetch one Indeed job posting by URL or job key: title, employer, location, pay range, job types, benefits, apply link and the full description.",
        docsUrl: "https://getanyapi.com/api/indeed/job",
        categories: ["jobs"],
    },
    endpoint: "/indeed.job",
    request: { method: "POST", path: "/v1/run/indeed.job" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
