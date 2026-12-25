import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookPostTranscriptQuery } from "./schema/inputs.ts";

/** GET /facebook/post-transcript - Get Facebook Video Transcript. */
export default defineEndpoint({
    meta: {
        displayName: "Get Facebook Video Transcript",
        summary: "Get the captions Facebook publishes for a video post.",
        description:
            "Get the captions Facebook publishes for a video post. Returns transcript.",
        docsUrl: "https://litescrape.com/docs/facebook-post-transcript",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/post-transcript" },
    input: { schema: { queryParams: zFacebookPostTranscriptQuery } },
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
            const hit = ["transcript"].some((key) => {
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
