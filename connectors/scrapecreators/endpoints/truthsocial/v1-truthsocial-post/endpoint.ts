// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Truth Social: Post",
        summary:
            "Fetches a single Truth Social post by URL, returning text, id, created_at, url, content, account details, media_attachments, card link previews, replies_count, reblogs_count, and favourites_count.",
        description:
            "Fetches a single Truth Social post by URL, returning text, id, created_at, url, content, account details, media_attachments, card link previews, replies_count, reblogs_count, and favourites_count. Set download_media=true to download attached images or video and return permanent Supabase URLs. Only posts from prominent public figures (e.g., Trump, Vance) are accessible without authentication.",
        docsUrl: "https://docs.scrapecreators.com/v1/truthsocial/post",
        categories: ["truthsocial"],
    },
    request: { method: "GET", path: "/v1/truthsocial/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base request",
                    description: "1 credit for the post",
                    consumes: { credit: "default", amount: 1 },
                },
                download_media: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "download_media surcharge",
                    description:
                        "+9 credits (10 total) when download_media=true finds media",
                    consumes: { credit: "default", amount: 9 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: data.input.queryParams.download_media === true
                ? { download_media: 1 }
                : {},
        }),
        evidence: ({ data, utils }) => ({
            counts: data.input.queryParams.download_media === true &&
                    (utils.json.optionalLen(
                            data.output,
                            "$.media_attachments",
                        ) ?? 0) > 0
                ? { download_media: 1 }
                : {},
        }),
    },
});
