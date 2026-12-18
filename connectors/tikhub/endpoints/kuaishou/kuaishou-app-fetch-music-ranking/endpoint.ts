// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Music ranking",
        summary: "Music ranking",
        description:
            "### Purpose:\n- Fetch music ranking (songs in musics[]), with cursor pagination.\n### Parameters:\n- tab_id: 100002=hot songs (default), 100063=Pi-plan ranking\n- count: Page size, default 20, range 1-50\n- pcursor: Cursor, empty for first page\n### Returns:\n- Music ranking data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_music_ranking_api_v1_kuaishou_app_fetch_music_ranking_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_music_ranking",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
