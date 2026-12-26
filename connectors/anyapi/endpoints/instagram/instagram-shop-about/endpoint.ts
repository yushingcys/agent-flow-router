// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Shop About",
        summary:
            "Get what an Instagram shop's About page shows for a handle: the shop's business name, address, email, phone, website and privacy policy link, and its logo.",
        description:
            "Get what an Instagram shop's About page shows for a handle: the shop's business name, address, email, phone, website and privacy policy link, and its logo.",
        docsUrl: "https://getanyapi.com/api/instagram/shop-about",
        categories: ["instagram"],
    },
    endpoint: "/instagram.shop_about",
    request: { method: "POST", path: "/v1/run/instagram.shop_about" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0022 },
            label: "request",
        },
    },
});
