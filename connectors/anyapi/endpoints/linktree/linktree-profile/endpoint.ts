// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Linktree Profile",
        summary:
            "Get a public Linktree page by URL: title, bio, picture, contact email, linked social accounts, and every link card with its destination.",
        description:
            "Get a public Linktree page by URL: title, bio, picture, contact email, linked social accounts, and every link card with its destination.",
        docsUrl: "https://getanyapi.com/api/linktree/profile",
        categories: ["people-enrichment"],
    },
    endpoint: "/linktree.profile",
    request: { method: "POST", path: "/v1/run/linktree.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
