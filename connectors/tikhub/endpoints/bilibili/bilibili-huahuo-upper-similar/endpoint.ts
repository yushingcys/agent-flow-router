// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creators with similar content",
        summary: "Get creators with similar content",
        description:
            "### Purpose:\n- Discover creators with content similar to the target creator and expand\n  a campaign's comparable-creator shortlist.\n\n### Parameters:\n- `upper_mid`: Required target creator UID.\n\n### Returns:\n- An array of similar creators with UID, nickname, avatar, and similarity information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_similar_api_v1_bilibili_huahuo_upper_similar_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/upper_similar" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
