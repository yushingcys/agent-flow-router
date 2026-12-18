// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: Get creator material center billboard",
        summary: "Get creator material center billboard",
        description:
            "### Purpose:\n- Get Douyin creator material center billboard data\n### Parameters:\n- billboard_tag: Billboard tag, 0=all, other values can be obtained through config interface\n    - 0: All\n    - 333: Food\n    - 334: Travel\n    - 299: Lifestyle\n    - 335: Automotive\n    - 336: Technology\n    - 302: Gaming\n    - 296: Anime\n    - 337: Entertainment\n    - 311: Celebrity\n    - 298: Sports\n    - 300: Culture & Education\n    - 301: Campus\n    - 297: Government\n    - 305: Fashion\n    - 306: Talent Show\n    - 669: Finance\n    - 314: Random\n    - 307: Animals & Plants\n    - 309: Graphics & Text\n    - 308: Drama\n    - 315: Parenting\n    - 718: Agriculture\n    - 310: Creative\n    - 312: Outdoor\n    - 926: Public Welfare\n- order_key: Order key\n    - 1: Highest views\n    - 2: Most likes\n    - 3: Most comments\n    - 4: Highest popularity\n- time_filter: Time filter\n    - 1: 24 hours\n    - 2: 7 days\n    - 3: 30 days\n### Return:\n- Creator material center billboard data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_material_center_billboard_api_v1_douyin_creator_fetch_creator_material_center_billboard_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_material_center_billboard",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
