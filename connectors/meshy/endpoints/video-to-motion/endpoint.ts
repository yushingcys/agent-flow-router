import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zVideoToMotionBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Video to Motion",
        summary: "Capture the motion of a person in a video as a 3D clip.",
        description: "Read the movement of a person in a 2 to 60 second " +
            "video into a GLB motion clip of the same length. Play it on a " +
            "biped rig by passing the returned id to Animate Character as " +
            "motion_task_id. 5 credits per second of video.",
        docsUrl: "https://docs.meshy.ai/api/v2/video-to-motion",
        categories: ["3d-generation"],
        notes: [
            "The hold prices the 60-second maximum, since a URL's length is " +
            "unknown before the run; the bill is the video's real length.",
        ],
    },
    request: { method: "POST", path: "/v2/video-to-motion" },
    input: { schema: { body: zVideoToMotionBody } },
    usage: {
        // Meshy rounds the charge to a whole credit (2.5 s costs 13), so the
        // line counts credits: a per-second line would round up the seconds
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "Meshy credits",
            description: "5 credits per second of video",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: () => ({ counts: { CREDIT: 300 } }),
        evidence: ({ data, utils, logger }) => {
            const ms = utils.json.optionalNum(
                data.output,
                "$.output.duration_ms",
            );
            if (ms === undefined) {
                logger.warn("meshy motion clip without a duration");
                return { counts: {} };
            }
            return { counts: { CREDIT: Math.round(ms / 200) } };
        },
    },
});
