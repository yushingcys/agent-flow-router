// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Group",
        summary:
            "Fetch one LinkedIn group by URL or id: name, description, rules, member count, logo and cover image, creation date, visibility and join settings, and its admins.",
        description:
            "Fetch one LinkedIn group by URL or id: name, description, rules, member count, logo and cover image, creation date, visibility and join settings, and its admins.",
        docsUrl: "https://getanyapi.com/api/linkedin/group",
        categories: ["linkedin"],
        notes: ["Send at least one of: url, groupId."],
    },
    endpoint: "/linkedin.group",
    request: { method: "POST", path: "/v1/run/linkedin.group" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0013 },
            label: "request",
        },
    },
});
