// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Webcast id to room id",
        summary: "Webcast id to room id",
        description:
            "### Purpose:\n- Webcast id to room id\n### Parameters:\n- webcast_id: Webcast id\n### Return:\n- Room id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/webcast_id_2_room_id_api_v1_douyin_web_webcast_id_2_room_id_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/webcast_id_2_room_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
