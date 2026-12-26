import { defineEndpoint } from "@shared/core";
import {
    countGenjutsu,
    estimateGenjutsu,
    genjutsuModel,
} from "../../schema/genjutsu.ts";
import { zGenjutsuBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Higgsfield Genjutsu Restyle",
        summary:
            "Redraw a video in a preset visual style, keeping its motion, framing and sound.",
        description:
            "Turn a live-action clip into one of Higgsfield's preset styles, with up to 5 character images to guide who appears. The source audio is kept. Get a preset_id from the styles endpoint. List price per second of source video: about $0.318 at 480p, $0.681 at 720p, $1.632 at 1080p.",
        docsUrl: "https://docs.higgsfield.ai/docs/models/genjutsu/restyle",
        categories: ["video-generation"],
        notes: [
            "The source file can be at most 200 MiB, before trimming.",
            "The hold prices the 30 second maximum, since a URL's length is " +
            "unknown before the run; the bill is Higgsfield's own quote for " +
            "the request.",
        ],
    },
    request: { method: "POST", path: "/higgsfield/genjutsu/restyle/v1.0" },
    input: {
        schema: {
            body: zGenjutsuBody.extend({
                resolution: zGenjutsuBody.shape.resolution.unwrap()
                    .default("720p"),
            }),
        },
    },
    usage: {
        model: genjutsuModel(0.318, 0.681, 1.632),
        estimate: estimateGenjutsu,
        evidence: countGenjutsu,
    },
});
