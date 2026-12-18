// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Video search results",
        summary: "Video search results",
        description:
            '### Purpose:\n- Search the Douyin Index video library with 4-dimensional filters:\n  category, duration, label type, publish date\n- Results contain basic video info plus core metrics (plays, likes, followers, etc.)\n### Parameters:\n- query: Search keyword (required), e.g. "food"\n- category_id: Category ID (string), default "0"=all\n    - Common examples: 601=Drama, 602=Celebrity, 603=Variety, 604=Movie, 605=TV Series,\n      606=Music, 607=Anime, 608=Games, 615=Tech, 628=Food, 629=Travel, 631=Fashion\n    - Full list (36 items incl. newly added) available via `fetch_item_filter_options`\n- date_type: Publish date filter, default 0=any\n    - Valid values: 0=any, 3=last 3 days, 7=last 7 days, 30=last 30 days\n- label_type: Video type (quality tag), default 0=any\n    - Valid values: 0=any, 1=low-follower hit, 2=high completion rate,\n      3=high follower growth, 4=high like rate\n- duration_type: Duration filter, default 0=any\n    - Valid values: 0=any, 1=0-15s, 6=15-60s, 7=60-120s, 8=120-180s, 9=over 180s\n### Note:\n- All filter values can be fetched dynamically via `GET /fetch_item_filter_options`\n  to avoid hard-coded outdated data.\n### Return:\n- Video list. Each item contains: itemId, itemTitle, cover, duration, publish time,\n  play count, like count, comment count, share count, author id/nickname/followers, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_query_api_v1_douyin_index_fetch_item_query_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_item_query" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
