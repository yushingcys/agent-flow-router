// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get live daily rank data",
        summary: "Get live daily rank data",
        description:
            "### Purpose:\n- Get live daily rank data\n### Parameters:\n- anchor_id: Anchor id, which can be obtained from the live room information interface, use the default value, this parameter will affect the returned data, you can try different anchor ids of different live rooms.\n- room_id: Live room id, which can be obtained from the live room information interface, use the default value, this parameter will affect the returned data, you can try different room ids of different live rooms.\n- rank_type: Rank type, parameter values are as follows:\n\n    | type | rankName | Group Type | Description |\n    |------|----------|------------|-------------|\n    | 0 | `hourly_rank` | GIFT_RANK | Hourly Rank |\n    | 1 | `weekly_rank` | GIFT_RANK | Weekly Rank |\n    | 5 | `rookie_star_rank` | GIFT_RANK | Rookie Star Rank |\n    | 6 | `sale_rank` | E_COMMERCE | Sale Rank |\n    | 8 | `daily_rank` | GIFT_RANK | Daily Rank |\n    | 10 | `weekly_game_rank` | GAME_RANK | Weekly Game Rank |\n    | 11 | `daily_game_rank` | GAME_RANK | Daily Game Rank |\n    | 12 | `hall_of_fame_rank` | GIFT_RANK | Hall of Fame Rank |\n    | 13 | `champion_tournament` | GIFT_RANK | Champion Tournament (includes phase_one/two/three) |\n    | 14 | `daily_rookie_star_rank` | GIFT_RANK | Daily Rookie Star Rank |\n    | 15 | `fans_team_rank` | GIFT_RANK | Fans Team Rank |\n    | 16 | `ranking_league` | GIFT_RANK | Ranking League (App display: D5 Level Rank) |\n    | 20 | `pubg` | GAME_RANK | PUBG Rank |\n    | 21 | `mlbb` | GAME_RANK | ...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_live_daily_rank_api_v1_tiktok_app_v3_fetch_live_daily_rank_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_live_daily_rank",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
