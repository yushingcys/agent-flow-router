// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Job",
        summary:
            "Get one job listing posted on X (Twitter) by URL or id: title, full description, location and work arrangement, team, the employer's apply link, and the company and account that posted it.",
        description:
            "Get one job listing posted on X (Twitter) by URL or id: title, full description, location and work arrangement, team, the employer's apply link, and the company and account that posted it.",
        docsUrl: "https://getanyapi.com/api/x-twitter/job",
        categories: ["twitter"],
    },
    endpoint: "/twitter.job",
    request: { method: "POST", path: "/v1/run/twitter.job" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
