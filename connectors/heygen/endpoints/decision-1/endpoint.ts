import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zUrlMedia } from "../../schema/media.ts";

/** Text or structured JSON, wherever HeyGen takes either. */
const zContent = z.union([
    z.string(),
    z.record(z.string(), z.unknown()),
    z.array(z.unknown()),
]);

/** `POST /v3/models/decisions` request body (docs/models/heygen-decision,
 *  read 2026-12-25), media as public URLs only. */
export const zDecisionBody = z.object({
    model: z.enum(["heygen-decision-1-turbo", "heygen-decision-1"]).describe(
        "heygen-decision-1-turbo (HeyGen's default, $0.042 per 1M input " +
            "tokens) or heygen-decision-1 for harder judgments ($0.07).",
    ).optional(),
    state: zContent.describe(
        "The material to evaluate, as text, an object or an array. Say here " +
            "what each media input is: the model does not see their names.",
    ),
    assets: z.object({
        images: z.record(
            z.string().min(1).max(1024),
            zUrlMedia("image (JPEG, PNG or WebP, up to 32 MiB)"),
        ).describe("Up to 100 images, keyed by a name you choose.").optional(),
        videos: z.record(
            z.string().min(1).max(1024),
            zUrlMedia("video (MP4, WebM or MOV, 0.5-60 s, up to 50 MiB)"),
        ).describe("Up to 10 videos; their soundtrack is heard too.")
            .optional(),
        audios: z.record(
            z.string().min(1).max(1024),
            zUrlMedia("audio clip (up to 30 minutes and 32 MiB)"),
        ).describe("Up to 10 audio clips.").optional(),
    }).strict().optional(),
    questions: z.record(
        z.string().regex(/^[^:\n]{1,256}$/),
        z.discriminatedUnion("type", [
            z.object({
                type: z.literal("noul"),
                instructions: zContent.nullable().optional(),
                criteria: z.object({
                    true: zContent.nullable().optional(),
                    false: zContent.nullable().optional(),
                }).strict().optional(),
            }).strict(),
            z.object({
                type: z.literal("choice"),
                instructions: zContent.nullable().optional(),
                criteria: z.record(z.string().min(1), zContent.nullable())
                    .describe(
                        "1 to 255 options, each mapped to when it applies.",
                    ),
            }).strict(),
            z.object({
                type: z.literal("score"),
                instructions: zContent.nullable().optional(),
                criteria: z.array(zContent).min(1).max(10).describe(
                    "Level descriptions from low to high; the index is the " +
                        "score, from 0.",
                ),
            }).strict(),
        ]),
    ).describe(
        "1 to 400 questions keyed by a name you choose: noul (probability " +
            "of true), choice (one of your options) or score (a level on " +
            "your scale). instructions say what to judge.",
    ),
}).strict();

/**
 * HeyGen Decision 1 - named judgments about text, images, video and audio.
 * Synchronous. Billed on `usage.input_tokens` only: $0.042 per 1M on Turbo,
 * $0.07 on Quality (help.heygen.com "HeyGen API Pricing & Credits
 * Explained", read 2026-12-25).
 */
export default defineEndpoint({
    meta: {
        displayName: "HeyGen Decision",
        summary:
            "Typed judgments on text, images, video and audio, HeyGen Decision 1.",
        description: "Ask up to 400 named questions about text or JSON plus " +
            "any mix of images, videos and audio clips, and get an answer " +
            "with probabilities for each: noul (yes/no), choice (one of your " +
            "categories) or score (a level on your scale). Use it to route, " +
            "moderate, check a clip against a brief or rank results. Returns " +
            "`data.answers` under your question names.",
        docsUrl: "https://developers.heygen.com/docs/models/heygen-decision",
        categories: ["decision-models"],
        notes: [
            "Billed on input tokens only: $0.042 per 1M on Turbo, $0.07 on " +
            "heygen-decision-1. Every question reads the shared input again, " +
            "so the bill grows with the number of questions.",
            "With media, whose tokens are unknown up front, the hold is one " +
            "full 262,144-token context window per question (about $0.011 on " +
            "Turbo).",
            "A URL inside state is only text: put media in assets.",
            "There is no idempotency key: a repeated request bills again.",
        ],
    },
    endpoint: "/v1/decision/heygen-decision-1",
    request: { method: "POST", path: "/v3/models/decisions" },
    input: {
        schema: {
            body: zDecisionBody.extend({
                model: zDecisionBody.shape.model.unwrap()
                    .default("heygen-decision-1-turbo"),
            }),
        },
    },
    // HeyGen answers 504 at 60 s; leave it room to say so
    timeouts: { requestMs: 75_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                turbo_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    consumes: { credit: "default", amount: 0.000000042 },
                    label: "Turbo input tokens",
                    description: "$0.042 per 1M input tokens",
                },
                quality_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    consumes: { credit: "default", amount: 0.00000007 },
                    label: "Quality input tokens",
                    description: "$0.07 per 1M input tokens",
                },
            },
        },
        /** One model read per question, each at most the context window.
         *  Text is bounded by its UTF-8 bytes. ponytail: 256 tokens per read
         *  stand in for HeyGen's unpublished prompt formatting. */
        estimate: ({ data }) => {
            const b = data.input.body;
            const media = Object.values(b.assets ?? {}).some((group) =>
                Object.keys(group ?? {}).length > 0
            );
            const [state, ...questions] = [
                b.state,
                ...Object.entries(b.questions),
            ].map((part) => {
                let bytes = 0;
                for (const ch of JSON.stringify(part)) {
                    const cp = ch.codePointAt(0) ?? 0;
                    bytes += cp <= 0x7f
                        ? 1
                        : cp <= 0x7ff
                        ? 2
                        : cp <= 0xffff
                        ? 3
                        : 4;
                }
                return bytes;
            });
            const tokens = questions.reduce(
                (sum, bytes) =>
                    sum +
                    (media ? 262_144 : Math.min(state + bytes + 256, 262_144)),
                0,
            );
            return {
                counts: b.model === "heygen-decision-1"
                    ? { quality_token: tokens }
                    : { turbo_token: tokens },
            };
        },
        evidence: ({ data, utils }) => {
            const tokens = utils.json.optionalNum(
                data.output,
                "$.data.usage.input_tokens",
            ) ?? 0;
            return {
                counts: data.input.body.model === "heygen-decision-1"
                    ? { quality_token: tokens }
                    : { turbo_token: tokens },
            };
        },
    },
});
