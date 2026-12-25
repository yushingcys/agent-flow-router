// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { durablePoll, durableStart } from "../../../schema/durable.ts";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Video Download",
        summary:
            "Download one YouTube video or Short as an MP4 file (H.264 video with AAC audio) at the quality you choose, 360p, 480p, 720p or 1080p, and get a link to the file that works with no API key for 3 days.",
        description:
            "Download one YouTube video or Short as an MP4 file (H.264 video with AAC audio) at the quality you choose, 360p, 480p, 720p or 1080p, and get a link to the file that works with no API key for 3 days. When YouTube has no H.264 file of the video at that quality, you get the nearest quality it has, which can be higher or lower; quality, width and height in the answer report what you got. Videos an hour long work. The price is a small amount per call plus an amount per GB of the file you get, never more than a maximum per minute of video at the quality you choose, metered by the second on the video's length plus one second. The video's length is looked up first, so the call is refused with no charge when its maximum is more than your maxCost, and a live stream or a premiere that has not aired yet is refused with no charge too. A download takes from a few seconds to a few minutes, so the call returns a request id with a link that collects the file when it is ready.",
        docsUrl: "https://getanyapi.com/api/youtube/video-download",
        categories: ["youtube"],
        notes: [
            "`max_cost_usd` is required: it is the most this download may cost, and AnyAPI refuses the call at no charge when the video's maximum (its length times the rate for `quality`) is above it.",
        ],
    },
    endpoint: "/youtube.video_download",
    request: { method: "POST", path: "/v1/run/youtube.video_download" },
    input: {
        schema: {
            body: zBody,
            queryParams: zQuery.required({ max_cost_usd: true }),
        },
    },
    timeouts: { runMs: 1_800_000, pollMs: 5_000 },
    lifecycle: { start: durableStart, poll: durablePoll },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.00219 },
                    label: "base fee",
                },
                file_size: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00001 },
                    label: "video file size",
                    description:
                        "0.12 US dollars per GB of the finished file, counted in steps of 1/12000 GB",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                file_size: Math.max(
                    0,
                    Math.round(
                        (Number(data.input.queryParams.max_cost_usd) -
                            0.00219) / 0.00001,
                    ),
                ),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                file_size: Math.ceil(
                    (utils.json.optionalNum(
                        data.output,
                        "$.output.data.fileSizeBytes",
                    ) ?? 0) * 12000 / 1e9,
                ),
            },
        }),
    },
});
