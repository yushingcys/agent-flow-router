import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { taskPoll, taskStart, videoNotes } from "../../schema/task.ts";
import { zSeedance25FlashBody } from "./schema/inputs.ts";

/**
 * Seedance 2.5 Flash - the 2.5 generation at about two thirds of the price:
 * up to 30 seconds, video editing and extension, native audio, with a
 * smaller reference budget. Called by its catalog Model ID; the older models
 * use the account's inference-endpoint handles.
 */
export default defineEndpoint({
    meta: {
        displayName: "Seedance 2.5 Flash Video (BytePlus)",
        summary:
            "Cheaper Seedance 2.5: up to 30s, 20 reference assets, video editing and extension.",
        description:
            "Generate AI video with ByteDance Seedance 2.5 Flash: up to 30 " +
            "seconds of coherent story in one request, video editing and " +
            "extension, and synchronized audio, for about two thirds of " +
            "what Seedance 2.5 costs. Turn a text prompt into a video, " +
            "animate a still image, pin exact first and last frames, or " +
            "steer generation with up to 10 reference images, 5 video clips " +
            "and 5 audio clips. Returns a downloadable MP4 or MOV " +
            "video_url, 4-30 seconds long, at 480p or 720p. Use Seedance " +
            "2.5 for larger reference sets and the best quality.",
        docsUrl: "https://docs.byteplus.com/en/docs/ModelArk/1520757",
        categories: ["video-generation"],
        notes: [
            ...videoNotes,
            'Editing and extension require ratio "adaptive" (the default) ' +
            'and an edit also needs duration "auto" (not the default).',
            'Say edits explicitly ("Video edit: remove everyone in ' +
            '@Video1 except the protagonist"; "Extend @Video1: ..."). ' +
            "Without that wording the model generates a NEW video from your " +
            "clips, billed in full, with no error.",
            "Refer to your inputs in the prompt by ordinal, numbered per " +
            "type in content[] order: @Image1, @Image2, @Video1, @Audio1.",
            "Reference videos are billed for their own seconds too. Their " +
            "length is unknown up front, so the hold adds the 30-second " +
            'maximum, and duration "auto" holds a 30-second output; the ' +
            "unused part is released at settle.",
        ],
    },
    /** PUBLIC identity: the friendly model name (design D1). */
    endpoint: "/v1/video/seedance-2.5-flash",
    request: { method: "POST", path: "/api/v3/contents/generations/tasks" },
    input: {
        schema: {
            // the 2.5 bindings (D25): "adaptive" is the one ratio every
            // task type accepts, and resolution + duration price the hold
            body: zSeedance25FlashBody.extend({
                resolution: zSeedance25FlashBody.shape.resolution.unwrap()
                    .default("720p"),
                duration: zSeedance25FlashBody.shape.duration.unwrap().default(
                    5,
                ),
                ratio: zSeedance25FlashBody.shape.ratio.unwrap()
                    .default("adaptive"),
                output_format: zSeedance25FlashBody.shape.output_format.unwrap()
                    .default("mp4"),
            }),
        },
        /** Pinned Model ID, plus the `"auto"` -> `-1` translation (D8). */
        toRequest: ({ data, utils }) => {
            const body = data.input.body ?? {};
            const duration = utils.json.optionalGet(body, "$.duration");
            return {
                ...data.input,
                body: utils.json.merge(body, {
                    ...(duration === "auto" ? { duration: -1 } : {}),
                    model: "dreamina-seedance-2-5-flash-261115",
                }),
            };
        },
    },
    lifecycle: { start: taskStart, poll: taskPoll },
    usage: {
        /** The VENDOR's published rate card, both columns (design D2/D3),
         *  read 2026-12-25 (docs.byteplus.com ModelArk/1544106). */
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "480p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "480p",
                    description: "$7.00 per 1M output tokens",
                    consumes: { credit: "default", amount: 0.000007 },
                },
                "480p_with_video": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "480p + reference video",
                    description: "$4.30 per 1M output tokens",
                    consumes: { credit: "default", amount: 0.0000043 },
                },
                "720p": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "720p",
                    description: "$7.00 per 1M output tokens",
                    consumes: { credit: "default", amount: 0.000007 },
                },
                "720p_with_video": {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "720p + reference video",
                    description: "$4.30 per 1M output tokens",
                    consumes: { credit: "default", amount: 0.0000043 },
                },
            },
        },
        /** The vendor's token formula (design D5), whose seconds count the
         *  input clips as well as the output. */
        estimate: ({ data }) => {
            const body = data.input.body;
            const dims = {
                "480p": {
                    "16:9": [864, 496],
                    "4:3": [752, 560],
                    "1:1": [640, 640],
                    "3:4": [560, 752],
                    "9:16": [496, 864],
                    "21:9": [992, 432],
                },
                "720p": {
                    "16:9": [1280, 720],
                    "4:3": [1112, 834],
                    "1:1": [960, 960],
                    "3:4": [834, 1112],
                    "9:16": [720, 1280],
                    "21:9": [1470, 630],
                },
            };
            const ratio = body.ratio === "adaptive" ? "16:9" : body.ratio;
            const size = dims[body.resolution][ratio];
            const refVideo = body.content.some((item) =>
                item.type === "video_url"
            );
            const seconds = (body.duration === "auto" ? 30 : body.duration) +
                (refVideo ? 30 : 0);
            const tokens = Math.round(
                size[0] * size[1] * 24 * seconds / 1024,
            );
            const key = !refVideo
                ? body.resolution
                : body.resolution === "480p"
                ? "480p_with_video"
                : "720p_with_video";
            return { counts: { [key]: tokens } };
        },
        /** Settle on the vendor's meter, keyed from the REQUEST (design D4). */
        evidence: ({ data, utils, logger }) => {
            const tokens = utils.json.optionalNum(
                data.output,
                "$.usage.completion_tokens",
            );
            if (tokens === undefined) {
                logger.warn(
                    "ark task settled without usage tokens - zero-billing",
                );
                return { counts: {} };
            }
            const body = data.input.body;
            const refVideo = body.content.some((item) =>
                item.type === "video_url"
            );
            const key = !refVideo
                ? body.resolution
                : body.resolution === "480p"
                ? "480p_with_video"
                : "720p_with_video";
            return { counts: { [key]: tokens } };
        },
    },
});
