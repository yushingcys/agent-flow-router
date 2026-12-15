// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Highlights Details",
        summary:
            "Returns a highlight's title, cover URL, user info and available stories from Instagram's public web source.",
        description:
            "Returns a highlight's title, cover URL, user info and available stories from Instagram's public web source. Legacy metadata including created_at, media_count and media_ids is omitted; cover details, owner details, video dimensions and some flags may also be missing. Story timestamps remain in items[].taken_at, with image/video URLs and link stickers when available; image stories can have null video fields. Missing metadata is not filled with defaults. The example shows a subset of stories and fields, with illustrative media and link URLs.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/instagram/user/highlight/detail",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/user/highlight/detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
