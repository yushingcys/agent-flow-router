// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Translate comment or caption",
        summary: "Translate comment or caption",
        description:
            "### Purpose:\n- Translate Instagram post caption\n- Internally forces is_caption=True, specifically for translating post captions\n### Parameters:\n- comment_id: Post media ID\n### Return:\n- `data.translation`: Translated text\n- `data.source_language`: Source language\n### Note:\n- The target translation language depends on the language setting of the account associated with the cookie used (usually English)\n- Cannot specify the target language, it is automatically determined by Instagram based on the account settings",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/translate_comment_api_v1_instagram_v3_translate_comment_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/translate_comment" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
