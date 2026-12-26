import { z } from "zod";
import {
    zExportAs,
    zFormat,
    zInstructions,
    zSharingOptions,
    zThemeId,
    zTitle,
} from "../../../schema/common.ts";

const LANGUAGES = [
    "af",
    "ar",
    "ar-sa",
    "bg",
    "bn",
    "bs",
    "ca",
    "cs",
    "cy",
    "da",
    "de",
    "el",
    "en",
    "en-gb",
    "en-in",
    "es",
    "es-419",
    "es-es",
    "es-mx",
    "et",
    "fa",
    "fi",
    "fr",
    "gu",
    "ha",
    "he",
    "hi",
    "hr",
    "hu",
    "id",
    "is",
    "it",
    "ja",
    "ja-da",
    "kk",
    "kn",
    "ko",
    "lt",
    "lv",
    "mk",
    "ml",
    "mr",
    "ms",
    "nb",
    "nl",
    "pl",
    "pt-br",
    "pt-pt",
    "ro",
    "ru",
    "sl",
    "sq",
    "sr",
    "sv",
    "sw",
    "ta",
    "te",
    "th",
    "tl",
    "tr",
    "uk",
    "ur",
    "uz",
    "vi",
    "yo",
    "zh-cn",
    "zh-tw",
] as const;

/** The still-image models on Gamma's price table. Its enum also lists four
 *  video models that Gamma says generate nothing here. */
const IMAGE_MODELS = [
    "flux-1-quick",
    "flux-2-klein",
    "flux-kontext-fast",
    "gpt-image-2-mini",
    "flux-1-pro",
    "flux-2-pro",
    "ideogram-v3-turbo",
    "recraft-v4",
    "leonardo-phoenix",
    "flux-2-flex",
    "flux-2-max",
    "flux-kontext-pro",
    "ideogram-v3",
    "recraft-v3",
    "gemini-2.5-flash-image",
    "gpt-image-2",
    "flux-1-ultra",
    "dall-e-3",
    "gemini-3.1-flash-image-mini",
    "flux-kontext-max",
    "recraft-v3-svg",
    "recraft-v4-svg",
    "ideogram-v3-quality",
    "gemini-3.1-flash-image",
    "gemini-3-pro-image",
    "gemini-3.1-flash-image-hd",
    "gpt-image-2-hd",
    "gemini-3-pro-image-hd",
    "recraft-v4-pro",
] as const;

/**
 * `POST /v1.0/generations` body (2026-12-25). Left out: `pages` and `publish`
 * (the agent's multi-page endpoint covers sites), headers and footers, and
 * what the provider names.
 */
export const zGenerationBody = z.object({
    inputText: z.string().min(1).max(400_000).describe(
        "A topic, an outline, or finished text in markdown. Image URLs in the " +
            "text are used in the gamma.",
    ),
    textMode: z.enum(["generate", "condense", "preserve"]).describe(
        "generate writes from a short brief, condense shortens long text, " +
            "preserve keeps your text as it is.",
    ).optional(),
    format: zFormat.optional(),
    numCards: z.number().int().min(1).max(100).describe(
        "Number of cards (slides) when cardSplit is auto. Sets the price.",
    ).optional(),
    cardSplit: z.enum(["auto", "inputTextBreaks"]).describe(
        "auto divides the text into numCards cards. inputTextBreaks starts a " +
            "new card at every --- line and ignores numCards.",
    ).optional(),
    title: zTitle.optional(),
    themeId: zThemeId.optional(),
    additionalInstructions: zInstructions.optional(),
    exportAs: zExportAs.optional(),
    textOptions: z.object({
        amount: z.enum(["brief", "medium", "detailed", "extensive"]).describe(
            "Text per card. Gamma defaults to medium. Not used by preserve.",
        ).optional(),
        tone: z.string().max(500).describe("Such as: confident, concise.")
            .optional(),
        audience: z.string().max(500).describe("Who will read it.").optional(),
        language: z.enum(LANGUAGES).describe(
            "Output language. Gamma defaults to en.",
        ).optional(),
    }).strict().optional(),
    imageOptions: z.object({
        source: z.enum([
            "aiGenerated",
            "pictographic",
            "pexels",
            "giphy",
            "webAllImages",
            "webFreeToUse",
            "webFreeToUseCommercially",
            "themeAccent",
            "placeholder",
            "noImages",
        ]).describe(
            "Where images come from. Only aiGenerated costs credits.",
        ).optional(),
        model: z.enum(IMAGE_MODELS).describe(
            "Image model for aiGenerated, 2 to 125 credits per image. This " +
                "endpoint uses flux-2-klein (2 credits) when you leave it out.",
        ).optional(),
        style: z.string().max(5000).describe(
            "Look of the AI images, such as: watercolor, soft light.",
        ).optional(),
    }).strict().optional(),
    cardOptions: z.object({
        dimensions: z.enum([
            "fluid",
            "16x9",
            "4x3",
            "pageless",
            "letter",
            "a4",
            "1x1",
            "4x5",
            "9x16",
        ]).describe(
            "presentation: fluid, 16x9, 4x3. document: fluid, pageless, " +
                "letter, a4. social: 1x1, 4x5, 9x16.",
        ).optional(),
    }).strict().optional(),
    sharingOptions: zSharingOptions.optional(),
}).strict();
