import { defineEndpoint, UsageModelKind } from "@shared/core";
import { evidenceFlagshipImage, imageLine } from "../../schema/flagship.ts";
import { zLongImageGenerationKling40Body } from "./schema/inputs.ts";

/** Kling Image 4.0 long image: one tall e-commerce detail page or web page
 *  design per request. */
const zSettings = zLongImageGenerationKling40Body.shape.settings;

export default defineEndpoint({
    meta: {
        displayName: "Kling Image 4.0 Long Image",
        summary:
            "Generate one tall e-commerce detail page or web page design as a single image.",
        description: "Generate one complete long image with Kling Image " +
            "4.0: an e-commerce product detail page from 1-3 product " +
            "photos, or a web page design from a prompt with optional " +
            "style and subject references. Strengths: a whole page laid " +
            "out in one image, prompts up to 166,000 characters. Limits: 1K " +
            "or 2K, one image per run; 60-220 units for an e-commerce page " +
            "by length and resolution, 140 / 152 for a web page at 1K / " +
            "2K, plus 0.8 per reference image. Returns outputs[].url " +
            "(30-day link). Suited for: marketplace listings, landing page " +
            "mockups.",
        categories: ["image-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/image/4-0/long-image-generation",
        notes: [
            "skill ecommerce needs 1-3 refer_image items; skill webpage " +
            "takes at most one style_refer_image and one " +
            "subject_refer_image, and no refer_image.",
            "Defaults: 1K, and medium length for an e-commerce page.",
        ],
    },
    request: { method: "POST", path: "/long-image-generation/kling-4.0" },
    input: {
        schema: {
            body: zLongImageGenerationKling40Body.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("1k"),
                }),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                ecommerce_short_1k: imageLine(
                    60,
                    "short e-commerce pages, 1K",
                    "for a short e-commerce page at 1K",
                ),
                ecommerce_short_2k: imageLine(
                    72,
                    "short e-commerce pages, 2K",
                    "for a short e-commerce page at 2K",
                ),
                ecommerce_medium_1k: imageLine(
                    120,
                    "medium e-commerce pages, 1K",
                    "for a medium e-commerce page at 1K",
                ),
                ecommerce_medium_2k: imageLine(
                    140,
                    "medium e-commerce pages, 2K",
                    "for a medium e-commerce page at 2K",
                ),
                ecommerce_long_1k: imageLine(
                    200,
                    "long e-commerce pages, 1K",
                    "for a long e-commerce page at 1K",
                ),
                ecommerce_long_2k: imageLine(
                    220,
                    "long e-commerce pages, 2K",
                    "for a long e-commerce page at 2K",
                ),
                webpage_1k: imageLine(
                    140,
                    "web pages, 1K",
                    "for a web page design at 1K",
                ),
                webpage_2k: imageLine(
                    152,
                    "web pages, 2K",
                    "for a web page design at 2K",
                ),
                reference_image: imageLine(
                    0.8,
                    "reference images",
                    "of reference input",
                ),
            },
        },
        /** Always one image. `length` is left to Kling's medium default
         *  rather than sent, since it does not apply to a web page. */
        estimate: ({ data }) => {
            const s = data.input.body.settings;
            const page = s.skill === "webpage"
                ? "webpage_"
                : "ecommerce_" + (s.length ?? "medium") + "_";
            return {
                counts: {
                    [page + s.resolution]: 1,
                    reference_image: data.input.body.contents.filter((item) =>
                        item.type !== "prompt"
                    ).length,
                },
            };
        },
        evidence: evidenceFlagshipImage,
    },
});
