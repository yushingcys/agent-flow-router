// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Pinterest Search",
        summary:
            "Search Pinterest by keyword and get pin, video, board, or profile results with titles, images, and links.",
        description:
            "Search Pinterest by keyword and get pin, video, board, or profile results with titles, images, and links.",
        docsUrl: "https://getanyapi.com/api/pinterest/search",
        categories: ["pinterest"],
    },
    endpoint: "/pinterest.search",
    request: { method: "POST", path: "/v1/run/pinterest.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
