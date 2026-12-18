// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Reactions",
        summary:
            "List who reacted to a LinkedIn post - reactor name, profile URL, job title, and reaction type.",
        description:
            "List who reacted to a LinkedIn post - reactor name, profile URL, job title, and reaction type. Lead-gen grade.",
        docsUrl: "https://getanyapi.com/api/linkedin/post-reactions",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.post_reactions",
    request: { method: "POST", path: "/v1/run/linkedin.post_reactions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0029 },
            label: "request",
        },
    },
});
