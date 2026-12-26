import { z } from "zod";
import { type RunState, Unit, UsageModelKind } from "@shared/core";
import { zMediaUrl } from "./media.ts";

/**
 * What the Genjutsu workflows share (docs.higgsfield.ai/docs/models/genjutsu,
 * 2026-12-25). All three bill the source video's length in whole seconds, at
 * most 30: longer videos are trimmed.
 */
export const genjutsuFields = {
    video_url: zMediaUrl(
        "the source video that supplies the motion, at least 4 seconds; only " +
            "the first 30 seconds are used",
    ),
    prompt: z.string().max(10_000).describe(
        "Extra guidance, such as who plays which role.",
    ).optional(),
    resolution: z.enum(["480p", "720p", "1080p"]).describe(
        "Output resolution. Sets the price per second.",
    ).optional(),
};

export const zReferenceImages = z.array(
    zMediaUrl("a character, object or scene reference"),
).min(1).max(8);

const seconds = (label: string, amount: number) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.SECOND,
    label,
    consumes: { credit: "default", amount },
} as const);

/** List prices per second of source video. */
export const genjutsuModel = <
    const A extends number,
    const B extends number,
    const C extends number,
>(sd: A, hd: B, fhd: C) => ({
    kind: UsageModelKind.COMPOSITE,
    components: {
        "480p": seconds("480p seconds", sd),
        "720p": seconds("720p seconds", hd),
        "1080p": seconds("1080p seconds", fhd),
    },
} as const);

/** A URL's length is unknown before the run, so the hold is the 30 second
 *  maximum. */
export const estimateGenjutsu = (
    { data }: { data: { input: { body: { resolution: string } } } },
) => ({ counts: { [data.input.body.resolution]: 30 } });

/** Higgsfield never reports the length it billed, so the seconds are read
 *  back from its quoted price at the list rate. */
export const countGenjutsu = (
    { data }: {
        data: {
            input: { body: { resolution: string } };
            lifecycle?: { state: Pick<RunState, "data"> };
            usage: { model: unknown };
        };
    },
) => {
    const resolution = data.input.body.resolution;
    const state = data.lifecycle?.state.data as { usd: number };
    const model = data.usage.model as {
        components: Record<string, { consumes: { amount: number } }>;
    };
    const rate = model.components[resolution].consumes.amount;
    return {
        counts: { [resolution]: Math.round(state.usd / rate * 1e6) / 1e6 },
    };
};
