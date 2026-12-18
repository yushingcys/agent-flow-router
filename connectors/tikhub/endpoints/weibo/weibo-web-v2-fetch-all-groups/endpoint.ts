// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get all groups information",
        summary: "Get all groups information",
        description:
            "### Purpose:\n- Get all group information on Weibo platform, including default and user-defined groups.\n### Parameters:\n- No additional parameters required\n### Return:\n- Group list, including group ID, name, container ID, etc.\n### Note:\n- Returned gid and containerid can be used as parameters for timeline API\n- Group information changes infrequently, recommend caching",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_all_groups_api_v1_weibo_web_v2_fetch_all_groups_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_all_groups" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
