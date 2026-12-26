// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter List",
        summary:
            "Fetch one public X (Twitter) list by its numeric id: name, description, owner, member count and follower count.",
        description:
            "Fetch one public X (Twitter) list by its numeric id: name, description, owner, member count and follower count.",
        docsUrl: "https://getanyapi.com/api/x-twitter/list",
        categories: ["twitter"],
    },
    endpoint: "/twitter.list",
    request: { method: "POST", path: "/v1/run/twitter.list" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
