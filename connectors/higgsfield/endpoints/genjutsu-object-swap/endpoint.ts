import { defineEndpoint } from "@shared/core";
import {
    countGenjutsu,
    estimateGenjutsu,
    genjutsuModel,
} from "../../schema/genjutsu.ts";
import { zGenjutsuBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Higgsfield Genjutsu Object Swap",
        summary:
            "Replace an object or product in a video while keeping everything else moving as it was.",
        description:
            "Give a source video and 1 to 8 reference images, and Genjutsu swaps the object you describe for yours, keeping the camera and the action. Suited to product placement and reusing one shoot for many variants. List price per second of source video: $0.154 at 480p, $0.3446 at 720p, $0.8346 at 1080p.",
        docsUrl: "https://docs.higgsfield.ai/docs/models/genjutsu/object-swap",
        categories: ["video-generation"],
        notes: [
            "The source needs at least 409600 pixels per frame (about 854x480).",
            "The hold prices the 30 second maximum, since a URL's length is " +
            "unknown before the run; the bill is Higgsfield's own quote for " +
            "the request.",
        ],
    },
    request: { method: "POST", path: "/higgsfield/genjutsu/object-swap/v1.0" },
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
