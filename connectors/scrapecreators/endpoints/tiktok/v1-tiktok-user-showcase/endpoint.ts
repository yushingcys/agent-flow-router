// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: User Showcase",
        summary:
            "Fetches products featured in a TikTok user's public showcase — the products a creator promotes on their profile.",
        description:
            "Fetches products featured in a TikTok user's public showcase — the products a creator promotes on their profile. Returns an array of product objects each with title, price, images, and shop details. Use POST request if pagination is cutting off too early. Just send the query params in the body. Gets public user's showcase products",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/user/showcase",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/user/showcase" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
