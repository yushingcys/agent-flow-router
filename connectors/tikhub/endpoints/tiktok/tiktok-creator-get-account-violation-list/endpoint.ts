// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Creator: Get Creator Account Violation Record List",
        summary: "Get Creator Account Violation Record List",
        description:
            "### Purpose:\n- Retrieve the violation history of a TikTok Shop creator account, providing details about past violations and corresponding enforcement actions.\n- The returned violation records include violation type, violation time, violation reasons, enforcement actions, appeal status, and eligibility for appeal.\n- Pagination is supported to retrieve multiple records in chronological order.\n- Suitable for creator account risk management, health monitoring, and compliance auditing.\n\n### Notes:\n- This API is available only for TikTok Shop creator accounts.\n- Pagination is supported; by default, it retrieves the latest violation records.\n\n### Parameters:\n- cookie: User's Cookie string for authentication\n- page: Integer, page number (default is `1`)\n- proxy: Optional HTTP proxy address, can be omitted if not needed\n    - Example format: `http://username:password@host:port`\n\n### Response:\n- `records`: List of violation records:\n  - `record_id`: Unique ID of the violation record\n  - `violation_time`: Time when the violation occurred (Unix timestamp)\n  - `violation_info`:\n    - `violation_reason`: Reason for the violation\n    - `violation_detail`: Detailed description (may be empty)\n    - `violation_suggestion`: Recommended corrective action\n    - `policy_url`: Link to the related policy\n    - `violation_type`: Type of violation (e.g., Video violation)\n  - `record_status`: Record status (1 = active)\n  - `appeal_status`: Appeal status (0 = not appealed, 1 = appealed)\n  - `enforcem...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_account_violation_list_api_v1_tiktok_creator_get_account_violation_list_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_account_violation_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
