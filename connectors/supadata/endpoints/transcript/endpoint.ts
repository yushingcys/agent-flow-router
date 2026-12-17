import { defineEndpoint, UsageModelKind } from "@shared/core";
import { z } from "zod";
import { zQuery } from "./schema/inputs.ts";

/**
 * GET /v1/transcript — universal video transcript across YouTube, TikTok,
 * Instagram, X (Twitter), Facebook, and public media URLs. Handles both
 * synchronous responses (200 / 206 transcript-unavailable) and asynchronous
 * jobs (202 `{ jobId }`, polled via `GET /v1/transcript/{jobId}`).
 */
export default defineEndpoint({
    meta: {
        displayName:
            "Supadata: Get Video Transcript (YouTube, TikTok, IG, X, FB)",
        summary:
            "Extract timestamped or plain-text transcripts from YouTube, TikTok, Instagram, X, Facebook, or direct media URLs with optional AI transcription fallback.",
        description:
            "Get a transcript from a video hosted on YouTube, TikTok, " +
            "Instagram, X (Twitter), Facebook, or a direct media file URL. " +
            "Fetches existing native captions (1 credit) or generates one " +
            "with AI when mode is `auto` or `generate` (2 credits/min). " +
            "Automatically polls asynchronous jobs when HTTP 202 is returned.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/transcript/transcript",
        categories: ["youtube", "tiktok", "instagram", "twitter", "facebook"],
        notes: [
            "Native captions cost 1 credit (including HTTP 206 when no native captions exist with mode=native).",
            "AI transcription (`mode=generate`, or `mode=auto` fallback) costs 2 credits per minute and is settled from `x-billable-requests`.",
        ],
    },
    request: { method: "GET", path: "/v1/transcript" },
    input: { schema: { queryParams: zQuery } },
    lifecycle: {
        state: z.strictObject({
            creditsCharged: z.number().nonnegative().optional(),
        }),
        start: async ({ utils }) => {
            const res = await utils.request();
            const raw = res.headers["x-billable-requests"];
            const parsed = raw !== undefined && /^\d+(\.\d+)?$/.test(raw.trim())
                ? Number(raw)
                : undefined;
            const creditsCharged =
                parsed !== undefined && Number.isFinite(parsed) && parsed > 0
                    ? parsed
                    : undefined;
            if (res.status === 202) {
                const jobId = utils.json.optionalGet(res.body, "$.jobId");
                if (typeof jobId !== "string" || jobId === "") {
                    throw Object.assign(
                        new Error("Supadata transcript 202 returned no jobId"),
                        { retriable: false },
                    );
                }
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: jobId,
                        ...(creditsCharged !== undefined
                            ? { data: { creditsCharged } }
                            : {}),
                    },
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
                ...(creditsCharged !== undefined
                    ? { state: { data: { creditsCharged } } }
                    : {}),
            };
        },
        poll: async ({ data, utils }) => {
            const jobId = data.lifecycle.state.externalRunId;
            if (jobId === undefined) {
                throw Object.assign(
                    new Error("Supadata transcript poll missing externalRunId"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                path: "/v1/transcript/" + encodeURIComponent(jobId),
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "Supadata transcript poll returned " + String(res.status),
                );
            }
            const status = utils.json.optionalGet(res.body, "$.status");
            const raw = res.headers["x-billable-requests"];
            const parsed = raw !== undefined && /^\d+(\.\d+)?$/.test(raw.trim())
                ? Number(raw)
                : undefined;
            const pollCredits =
                parsed !== undefined && Number.isFinite(parsed) && parsed > 0
                    ? parsed
                    : undefined;
            const prevCredits = data.lifecycle.state.data?.creditsCharged;
            const finalCredits = pollCredits ?? prevCredits;
            if (status === "failed") {
                return {
                    kind: "COMPLETED",
                    httpStatus: 500,
                    providerHttpStatus: res.status,
                    output: utils.json.optionalGet(res.body, "$.error") ??
                        res.body,
                };
            }
            if (status !== "completed") {
                return {
                    kind: "RUNNING",
                    state: {
                        externalRunId: jobId,
                        ...(typeof status === "string"
                            ? { stage: status }
                            : {}),
                        ...(finalCredits !== undefined
                            ? { data: { creditsCharged: finalCredits } }
                            : {}),
                    },
                };
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                providerHttpStatus: res.status,
                output: res.body,
                ...(finalCredits !== undefined
                    ? { state: { data: { creditsCharged: finalCredits } } }
                    : {}),
            };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
