import { defineEndpoint } from "@shared/core";
import {
    countGenjutsu,
    estimateGenjutsu,
    genjutsuModel,
} from "../../schema/genjutsu.ts";
import { zGenjutsuBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Higgsfield Genjutsu Motion Transfer",
        summary:
            "Put your own characters into an existing video while keeping its motion.",
        description:
            "Give a source video and 1 to 8 reference images, and Genjutsu recasts the people in it as your characters, keeping the movement, timing and framing. Suited to character-consistent series, dance and performance clips, and localized ads. List price per second of source video: $0.154 at 480p, $0.3446 at 720p, $0.8346 at 1080p.",
        docsUrl:
            "https://docs.higgsfield.ai/docs/models/genjutsu/motion-transfer",
        categories: ["video-generation"],
        notes: [
            "The hold prices the 30 second maximum, since a URL's length is " +
            "unknown before the run; the bill is Higgsfield's own quote for " +
            "the request.",
        ],
    },
    request: {
        method: "POST",
        path: "/higgsfield/genjutsu/motion-transfer/v1.0",
    },
    input: {
        schema: {
            body: zGenjutsuBody.extend({
                resolution: zGenjutsuBody.shape.resolution.unwrap()
                    .default("720p"),
            }),
        },
    },
    usage: {
        model: genjutsuModel(0.154, 0.3446, 0.8346),
        estimate: estimateGenjutsu,
        evidence: countGenjutsu,
    },
});
