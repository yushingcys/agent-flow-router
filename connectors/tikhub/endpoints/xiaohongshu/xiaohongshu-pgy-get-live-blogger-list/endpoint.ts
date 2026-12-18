// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: PGY live blogger square",
        summary: "PGY live blogger square",
        description:
            '### Purpose:\n- Replica of PGY "Find Bloggers → Live Blogger Square"; filter live-commerce bloggers by\n  e-commerce conversion, live performance and fans purchasing power\n\n### 1. Difference from the Note Blogger Square\nThey are **two parallel entry points** with almost no overlapping filters (note seeding vs.\nlive commerce), but they **return the same blogger ID space**, so results are cross-usable.\n\n### 2. Filter Groups\n| Group | Covers |\n|---|---|\n| `nick_name` | Search by nickname (top-level param, not a group) |\n| `category` | Cooperation categories (level 1 + 2) |\n| `buyer` | Buyer groups, content personas |\n| `ecom` | Average GMV, partner-brand average GMV, average transaction value |\n| `live` | Live plans (and plan dates) + live performance (avg viewers, peak online) |\n| `fans` | Fans count, age, gender, consumption power |\n| `flags` | Actively seeking cooperation, high reply rate, contact visible, worked with brands, follow relations, high live potential, daily broadcaster, celebrity |\n\n### 3. Range Fields (value = `{"min": x, "max": y}`)\n| Path | Web filter |\n|---|---|\n| `fans.count` | Fans count |\n| `ecom.avg_gmv` / `ecom.brand_avg_gmv` | Average GMV / partner-brand average GMV (CNY) |\n| `ecom.atv` | Average transaction value (CNY). Upstream matches by **tier**, so any overlapping tier is included |\n| `live.avg_viewer` / `live.max_online` | Average viewers / peak concurrent viewers |\n\n### 4. Boolean Flags (value = `true`)\n| Path | Web filter |\n|---|---|\n| `live.ha...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_live_blogger_list_api_v1_xiaohongshu_pgy_get_live_blogger_list_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_live_blogger_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
