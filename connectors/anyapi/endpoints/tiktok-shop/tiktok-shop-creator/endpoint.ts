// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Creator",
        summary:
            "TikTok Shop creator performance by handle: GMV range, promoted product count, brand collaborations, follower age/gender/location demographics, category GMV split, and video versus live engagement.",
        description:
            "TikTok Shop creator performance by handle: GMV range, promoted product count, brand collaborations, follower age/gender/location demographics, category GMV split, and video versus live engagement. A creator nobody has looked up before can fail while the data is still being collected; that call is charged at cost, a little less than a found creator.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/creator",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.creator",
    request: { method: "POST", path: "/v1/run/tiktok_shop.creator" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
            label: "request",
        },
    },
});
