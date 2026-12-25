// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Highlight Detail",
        summary:
            "Fetch the details and media items of a single Instagram story highlight by id or highlight URL.",
        description:
            "Fetch the details and media items of a single Instagram story highlight by id or highlight URL.",
        docsUrl: "https://getanyapi.com/api/instagram/highlight-detail",
        categories: ["instagram"],
    },
    endpoint: "/instagram.highlight_detail",
    request: { method: "POST", path: "/v1/run/instagram.highlight_detail" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
