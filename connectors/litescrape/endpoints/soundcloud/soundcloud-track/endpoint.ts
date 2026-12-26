import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSoundcloudTrackQuery } from "./schema/inputs.ts";

/** GET /soundcloud/track - Get SoundCloud Track. */
export default defineEndpoint({
    meta: {
        displayName: "Get SoundCloud Track",
        summary:
            "Read public SoundCloud track metadata, duration, and available engagement counts.",
        description:
            "Read public SoundCloud track metadata, duration, and available engagement counts. Returns the track fields (title, artist, duration, plays).",
        docsUrl: "https://litescrape.com/docs/soundcloud-track",
        categories: ["soundcloud"],
    },
    request: { method: "GET", path: "/soundcloud/track" },
    input: { schema: { queryParams: zSoundcloudTrackQuery } },
    usage: {
        /** One Litescrape credit per call that returned a result group (the
         *  flat card cited in provider.ts). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "calls with results",
            description: "calls whose response carried a result group",
            consumes: { credit: "default", amount: 1 },
        },
        /** 1 when a documented result group is non-empty and the vendor's
         *  `billed` flag does not say the call was free. */
        evidence: ({ data, utils }) => {
            const hit = ["id"].some((key) => {
                const value = utils.json.optionalGet(data.output, "$." + key);
                if (value === undefined || value === null) return false;
                return typeof value === "object"
                    ? Object.keys(value).length > 0
                    : value !== "";
            });
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
