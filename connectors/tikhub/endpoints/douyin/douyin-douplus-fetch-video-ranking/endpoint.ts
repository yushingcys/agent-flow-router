// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Get DOU+ video ranking",
        summary: "Get DOU+ video ranking",
        description:
            "### Purpose:\n- Get the DOU+ video ranking board, filterable by time range, category and dimension\n### Parameters:\n- time_range: Time range, 1 / 2 / 3, default 2\n- tag_id: Category id, default 634 (Entertainment). Full map: 601 Plot, 602 Star, 606 Music, 607 ACGN,\n  608 Game, 609 CurrentAffairs, 612 Dance, 614 Agriculture, 615 Sci-Tech, 616 Finance, 617 ParentChild,\n  619 Life, 621 Health, 623 Emotion, 624 Culture, 625 Office, 626 Education, 627 Photography, 628 Food,\n  629 Travel, 631 Fashion, 633 Sport, 634 Entertainment, 635 Car\n- dim_type: Ranking dimension, default 5. 1=low-fan hits, 2=high completion, 3=high like-rate, 4=high follower-growth, 5=hotness index\n- adv_id: Advertiser id, optional\n### Return:\n- Video ranking data (items, authors, metrics, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_video_ranking_api_v1_douyin_douplus_fetch_video_ranking_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_video_ranking",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
