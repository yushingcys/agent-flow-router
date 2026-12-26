// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Account Status",
        summary:
            "Check whether an X (Twitter) username belongs to an active account, a suspended one, or none at all (never created, deactivated or renamed), and whether an active account is protected, by username.",
        description:
            "Check whether an X (Twitter) username belongs to an active account, a suspended one, or none at all (never created, deactivated or renamed), and whether an active account is protected, by username.",
        docsUrl: "https://getanyapi.com/api/x-twitter/account-status",
        categories: ["twitter"],
    },
    endpoint: "/twitter.account_status",
    request: { method: "POST", path: "/v1/run/twitter.account_status" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0003 },
            label: "request",
        },
    },
});
