import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAnimationsBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Meshy Animate Character",
        summary:
            "Animate a rigged character with library actions or a generated motion clip.",
        description: "Play up to ten library animations, or one clip from " +
            "Text to Motion or Video to Motion, on a character you rigged " +
            "with Meshy Rigging. Returns the animated GLB and FBX, plus an " +
            "optional USDZ, armature-only or re-timed FBX file. 3 credits " +
            "per action.",
        docsUrl: "https://docs.meshy.ai/api/v2/animation",
        categories: ["3d-generation"],
        notes: [
            "Send exactly one of action_id, action_ids and motion_task_id. " +
            "Anything else is refused (free).",
            "Generated motion clips expire 3 days after their task finishes.",
        ],
    },
    request: { method: "POST", path: "/v2/animations" },
    input: { schema: { body: zAnimationsBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "animation",
            consumes: { credit: "default", amount: 3 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.action_ids?.length ?? 1 },
        }),
        evidence: ({ data }) => ({
            counts: { RESULT: data.input.body.action_ids?.length ?? 1 },
        }),
    },
});
