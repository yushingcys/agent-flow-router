// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Resolve Links",
        summary:
            "Turn Google redirect links (google.com/goto?url=...) into the destination URLs they point to.",
        description:
            "Turn Google redirect links (google.com/goto?url=...) into the destination URLs they point to. Google search, video, jobs and AI Overview results carry such a link in place of the destination when Google withholds it. Send up to 100 links in one call and get each one back in the order sent, with its destination, or resolved false when Google would not reveal it. One price per call whatever the number of links; a call usually answers in under 30 seconds and can take about a minute.",
        docsUrl: "https://getanyapi.com/api/google/resolve-links",
        categories: ["web-search"],
    },
    endpoint: "/google.resolve_links",
    request: { method: "POST", path: "/v1/run/google.resolve_links" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
