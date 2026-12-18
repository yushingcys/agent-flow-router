// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate XGnarly",
        summary: "Generate XGnarly",
        description:
            "### Purpose:\n- Generate XGnarly encryption, used for TikTok Web API requests\n- This interface uses the latest version (V5.2.0, as of March 2026) signing service, User-Agent cannot be customized, a common browser User-Agent will be automatically generated\n- This interface perfectly restores the algorithm, ignores all risk controls except for verification codes\n### Parameters:\n- url (str): The requested API URL without signature (X-Bogus or X-Gnarly) and including the domain name, no need to URL encode\n- body (str): The API parameters of the request, applicable for POST requests, not required for GET requests\n### Return:\n- X-Gnarly encryption string + User-Agent of a random browser",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_xgnarly_api_v1_tiktok_web_generate_xgnarly_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/web/generate_xgnarly" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
