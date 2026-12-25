// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Profile Playlists",
        summary:
            "List the playlists a TikTok creator has published on their profile, with each playlist's name, video count and cover image.",
        description:
            "List the playlists a TikTok creator has published on their profile, with each playlist's name, video count and cover image.",
        docsUrl: "https://getanyapi.com/api/tiktok/profile-playlists",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.profile_playlists",
    request: { method: "POST", path: "/v1/run/tiktok.profile_playlists" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00115 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
