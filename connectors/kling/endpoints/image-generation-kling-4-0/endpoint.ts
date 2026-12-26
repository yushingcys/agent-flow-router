import { defineEndpoint, UsageModelKind } from "@shared/core";
import { evidenceFlagshipImage, imageLine } from "../../schema/flagship.ts";
import { zImageGenerationKling40Body } from "./schema/inputs.ts";

/**
 * Kling Image 4.0: text-to-image and image-to-image, single images or a
 * related series, native up to 8K. Same task lifecycle as the video models;
 * the result is `outputs[]` of type image.
 */
const zSettings = zImageGenerationKling40Body.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling Image 4.0",
        summary:
            "Generate single images or a consistent series from text and up to 10 reference images, up to 8K.",
        description: "Generate images from a text prompt, optionally guided " +
            "by up to 10 reference images, at 2K, 4K or native 8K with " +
            "Kling Image 4.0: 1-9 independent images, or a series of 2-10 " +
            "that stay consistent with each other. Strengths: native 8K, " +
            "text rendering, cross-image consistency, prompts up to 50,000 " +
            "characters. Limits: 16 / 24 / 40 units per image at 2K / 4K / " +
            "8K plus 0.8 per reference image. Returns outputs[].url (30-day " +
            "links); images of one series share a group_id. Suited for: " +
            "posters, product imagery, storyboards, character sheets.",
        categories: ["image-generation"],
        docsUrl: "https://kling.ai/document-api/api/image/4-0/image-generation",
        notes: [
            "Defaults: one 2K image, aspect ratio auto.",
            "Reference images are billed too: 0.8 units each, once per run.",
            "With 8-10 reference images the prompt limit drops to 10,000 " +
            "English or 4,200 non-English characters.",
            "series_amount auto holds 10 images and settles on how many " +
            "came back.",
        ],
    },
    request: { method: "POST", path: "/image-generation/kling-4.0" },
    input: {
        schema: {
            // Kling's defaults at the BINDING (D25), `settings` prefaulted
            // so every price selector materializes (D24).
            body: zImageGenerationKling40Body.extend({
                settings: zSettings.extend({
                    result_type: zSettings.shape.result_type.unwrap()
                        .default("single"),
                    n: zSettings.shape.n.unwrap().default(1),
                    series_amount: zSettings.shape.series_amount.unwrap()
                        .default(4),
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("2k"),
                }).prefault({}),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                "2k": imageLine(16, "2K images", "at 2K"),
                "4k": imageLine(24, "4K images", "at 4K"),
                "8k": imageLine(40, "8K images", "at 8K"),
                reference_image: imageLine(
                    0.8,
                    "reference images",
                    "of reference input",
                ),
            },
        },
        /** auto may return up to 10 images, so it holds 10. */
        estimate: ({ data }) => {
            const s = data.input.body.settings;
            return {
                counts: {
                    [s.resolution]: s.result_type === "single"
                        ? s.n
                        : s.series_amount === "auto"
                        ? 10
                        : s.series_amount,
                    reference_image: data.input.body.contents.filter((item) =>
                        item.type !== "prompt"
                    ).length,
                },
            };
        },
        evidence: evidenceFlagshipImage,
    },
});
