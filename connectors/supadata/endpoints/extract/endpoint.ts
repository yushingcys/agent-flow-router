import { defineEndpoint, UsageModelKind } from "@shared/core";
import { z } from "zod";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/extract — async AI structured data extraction from videos. */
export default defineEndpoint({
    meta: {
        displayName: "Supadata: Extract Structured Data from Video",
        summary:
            "Analyze a YouTube, TikTok, Instagram, X, or Facebook video with AI and extract structured JSON data matching a prompt or schema.",
        description:
            "Use AI to analyze video content and extract structured data. " +
            "Provide a prompt, a JSON Schema, or both. Supports YouTube, " +
            "TikTok, Instagram, Twitter/X, Facebook, and direct media URLs. " +
            "Automatically polls the async job until completion.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/extract/extract",
        categories: ["youtube", "tiktok", "instagram", "twitter", "facebook"],
        notes: [
            "Billed at 5 credits per minute of video (minimum 5 credits), settled from `x-billable-requests`.",
        ],
    },
    request: { method: "POST", path: "/v1/extract" },
    input: { schema: { body: zBody } },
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
            if (res.status < 200 || res.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const jobId = utils.json.optionalGet(res.body, "$.jobId");
            if (typeof jobId !== "string" || jobId === "") {
                throw Object.assign(
                    new Error("Supadata extract submit returned no jobId"),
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
        },
        poll: async ({ data, utils }) => {
            const jobId = data.lifecycle.state.externalRunId;
            if (jobId === undefined) {
                throw Object.assign(
                    new Error("Supadata extract poll missing externalRunId"),
                    { retriable: false },
                );
            }
            const res = await utils.http({
                method: "GET",
                path: "/v1/extract/" + encodeURIComponent(jobId),
            });
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "Supadata extract poll returned " + String(res.status),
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
            consumes: { credit: "default", amount: 5 },
        },
    },
});
