// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Tag feed",
        summary: "Tag feed",
        description:
            "### Purpose:\n- Tag aggregation page: tagInfo + related feed (mixFeeds[]). Hashtag page has 4 sub tabs.\n### Parameters:\n- general_tag_id: Tag ID. Topic tag uses tag name or search_tag's numeric id; sound tag uses encoded id.\n- tab: hot / latest / image / live\n- tag_name: Tag display name (recommended for topic tags)\n- tag_type: 1=topic tag, 29=sound/music tag\n- tag_source: 2=from search, 3=sound tag from photo page\n- from_photo_id: Source photoId (optional)\n- pcursor: Cursor, empty for first page\n### Returns:\n- Tag info + feed data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_tag_feed_api_v1_kuaishou_app_fetch_tag_feed_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/fetch_tag_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
