// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Similar Accounts",
        summary:
            "List the accounts X recommends as similar to a public X (Twitter) account, by username.",
        description:
            "List the accounts X recommends as similar to a public X (Twitter) account, by username. One page of usually 10 to 20 accounts; X lists none for some accounts, which returns an empty list.",
        docsUrl: "https://getanyapi.com/api/x-twitter/similar-accounts",
        categories: ["twitter"],
    },
    endpoint: "/twitter.similar_accounts",
    request: { method: "POST", path: "/v1/run/twitter.similar_accounts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00049 },
            label: "request",
        },
    },
});
