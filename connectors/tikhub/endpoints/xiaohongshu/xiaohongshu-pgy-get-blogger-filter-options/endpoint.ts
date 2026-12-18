// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY blogger filter options",
        summary: "Get PGY blogger filter options",
        description:
            '### Purpose:\n- Fetch selectable values for the **tree-style filters** used by `/get_blogger_list`\n- These are maintained by the platform and change over time — **do not hardcode them**;\n  the result is fairly stable, so caching on the client side is recommended\n### Request Body Parameters:\n- None\n### Return:\n- `industryTags` → **industry** (`taxonomy1Tag` L1 + `taxonomy2Tags` L2), feeds\n  `coop.industry` / `flags.industry_first` of /get_blogger_list\n  — **this is "industry", NOT "blogger category"**; blogger category\n  (`blogger.content_tag`) is not in this dictionary — pass the site\'s category\n  name directly (美妆/护肤/母婴/时尚…)\n- `personalTagsV2` → blogger personas (family / occupation / background → group → leaf)\n- `featureTags` → content expertise (level 1 + 2)\n- `contentTheme` → content themes\n- `audience20` → top-20 crowd segments\n- `automotiveIndustryTag` → industry-specific portraits\n- `consumerBehavior` → estimated consumption behavior (may be `null` for some accounts)\n- `market` → marketing goals\n- `activities` → campaigns; each `code` is a valid value for `flags.activity_codes`\n\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" lives here\n### Billing:\n- HTTP 200 → **charged**, including "no result" (`data` is null, e.g. ID not found or filters matched\n  nothing): the request did reach PGY, so retrying...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_filter_options_api_v1_xiaohongshu_pgy_get_blogger_filter_options_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_filter_options",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
