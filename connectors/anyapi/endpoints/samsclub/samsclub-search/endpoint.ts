// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Sam's Club Search",
        summary:
            "Search SamsClub.com by keyword with optional sort, price-range, and page filters and get title, member price, stock, and rating for each product in one normalized response.",
        description:
            "Unofficial third-party data from AnyAPI, not an official Sam's Club API. Sam's Club's terms may prohibit scraping, and results can stop when AnyAPI's sources change. Search SamsClub.com by keyword with optional sort, price-range, and page filters and get title, member price, stock, and rating for each product in one normalized response.",
        docsUrl: "https://getanyapi.com/api/samsclub/search",
        categories: ["sams-club"],
        notes: [
            "Unofficial third-party data from AnyAPI, not an official Sam's Club API. Sam's Club's terms may prohibit scraping, and results can stop when AnyAPI's sources change.",
        ],
    },
    endpoint: "/samsclub.search",
    request: { method: "POST", path: "/v1/run/samsclub.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00319 },
            label: "request",
        },
    },
});
