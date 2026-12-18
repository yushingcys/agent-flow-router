// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY note components",
        summary: "Get PGY note components",
        description:
            '### Purpose:\n- Get the components attached to a single note (content search / comment-area / bottom)\n- Mirrors the component tags under the title in the PGY note detail dialog\n### Request Body Parameters:\n- note_id: Note ID, same sources as /get_note_comments\n### Not a duplicate of compClickData in get_note_detail:\n- This endpoint returns component **configuration**: which component, search word,\n  brand, blogger, button label, jump target\n- compClickData returns component **click-rate tiers**: normal / high / very high\n  (thresholds 0-2% / 2%-10% / 10%+)\n### Return:\n- Three component slots under `data.data`, **null when the component is not attached**:\n    - noteContent: content component. subType (e.g. NOTE_CONTENT_SEARCH) / searchWord /\n      brandName / gameAppId\n    - noteComment: comment-area component. componentInfo (subType / name / buttonName /\n      content / jumpType, jumpUrl / type) + brandInfo + kolInfo\n    - noteBottom: bottom component; empirically null for most notes\n- Useful for seeing which conversion component a sponsored note carries and where it points\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying on empty da...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_note_components_api_v1_xiaohongshu_pgy_get_note_components_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_note_components",
    },
    input: { schema: { body: zBody } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
