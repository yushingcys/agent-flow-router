import { z } from "zod";
import {
    type EstimateData,
    type FnUsage,
    type FnUtils,
    type Json,
    Unit,
    UsageModelKind,
} from "@shared/core";
import { zUrlMedia } from "./media.ts";

/**
 * HeyGen Avatar 6 (`POST /v3/models/avatars`), shared by the photo and the
 * reference-video endpoints: the request fields, the rate card and its
 * quantities (docs/models/avatar-6, read 2026-12-25). The job is submitted
 * and polled by the shared video lifecycle (schema/video.ts).
 */
export const avatarFields = {
    model: z.enum(["heygen-avatar-6", "heygen-avatar-6-turbo"]).describe(
        "heygen-avatar-6 for the best quality ($0.10 per second at 1080p), " +
            "or heygen-avatar-6-turbo, faster at half the price ($0.05).",
    ),
    audio: zUrlMedia(
        "speech to perform (WAV or MP3, at most 10 minutes); the video runs " +
            "as long as it does",
    ),
    resolution: z.enum(["1080p", "2k"]).describe(
        "Output size class; selects the rate. HeyGen defaults to 1080p.",
    ).optional(),
    service_tier: z.enum(["default", "fast"]).describe(
        "fast renders up to 2.5x sooner at twice the rate.",
    ).optional(),
    motion_prompt: z.string().min(1).max(1200).describe(
        "Gestures, expression, posture and camera behavior.",
    ).optional(),
    motion_expressiveness: z.enum(["default", "less"]).describe(
        "less gives fewer, smaller gestures and calmer expressions.",
    ).optional(),
    output_width: z.number().int().positive().multipleOf(2).describe(
        "Resize the finished video; send it with output_height. Omit both " +
            "to keep the reference's proportions.",
    ).optional(),
    output_height: z.number().int().positive().multipleOf(2).optional(),
};

/** The rate selectors, defaulted at the bindings (D25). */
export const avatarBound = {
    resolution: avatarFields.resolution.unwrap().default("1080p"),
    service_tier: avatarFields.service_tier.unwrap().default("default"),
};

const line = (label: string, amount: number) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.SECOND,
    consumes: { credit: "default", amount },
    label,
});

/** HeyGen's self-serve API prices per minute of video, charged by the
 *  second (help.heygen.com "HeyGen API Pricing & Credits Explained", read
 *  2026-12-25): Turbo $3.00 at 1080p and $5.25 at 2k, Avatar 6 $6.00 and
 *  $8.70, twice that on the fast tier. */
export const avatarModel = {
    kind: UsageModelKind.COMPOSITE,
    components: {
        turbo_1080p: line("Turbo 1080p seconds", 0.05),
        turbo_2k: line("Turbo 2k seconds", 0.0875),
        quality_1080p: line("Avatar 6 1080p seconds", 0.1),
        quality_2k: line("Avatar 6 2k seconds", 0.145),
        turbo_1080p_fast: line("Turbo 1080p seconds, fast tier", 0.1),
        turbo_2k_fast: line("Turbo 2k seconds, fast tier", 0.175),
        quality_1080p_fast: line("Avatar 6 1080p seconds, fast tier", 0.2),
        quality_2k_fast: line("Avatar 6 2k seconds, fast tier", 0.29),
    },
} as const;

type BoundBody = { model: string; resolution: string; service_tier: string };

/** A URL's length is unknown before HeyGen reads it, so the hold is the
 *  documented 10-minute audio maximum (docs/usage-limits "Avatar Input"). */
export const estimateAvatar = (
    { data }: {
        data: Omit<EstimateData, "input"> & { input: { body: BoundBody } };
    },
): FnUsage => {
    const b = data.input.body;
    const key = (b.model === "heygen-avatar-6-turbo" ? "turbo_" : "quality_") +
        b.resolution + (b.service_tier === "fast" ? "_fast" : "");
    return { counts: { [key]: 600 } };
};

/** The completed job's `duration` is the video HeyGen bills. */
export const evidenceAvatar = (
    { data, utils }: {
        data: { input: { body: BoundBody }; output: Json };
        utils: FnUtils;
    },
): FnUsage => {
    const b = data.input.body;
    const seconds = Math.ceil(
        utils.json.optionalNum(data.output, "$.duration") ?? 0,
    );
    if (seconds <= 0) return { counts: {} };
    const key = (b.model === "heygen-avatar-6-turbo" ? "turbo_" : "quality_") +
        b.resolution + (b.service_tier === "fast" ? "_fast" : "");
    return { counts: { [key]: seconds } };
};

export const avatarNotes = [
    "Per second of video: Turbo $0.05 at 1080p and $0.0875 at 2k, Avatar 6 " +
    "$0.10 and $0.145; service_tier fast doubles it.",
    "The audio's length is unknown until HeyGen reads it, so the hold is the " +
    "10-minute maximum ($30 on Turbo 1080p, $60 on Avatar 6 1080p); the bill " +
    "is the finished video's length and the rest is released.",
    "Bring speech audio, not a script: /text-to-speech makes it.",
    "Generation is asynchronous and runs to completion once submitted - " +
    "there is no cancel.",
    "Only use a real person's likeness and voice with their permission.",
];
