import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `POST /higgsfield/cinema-studio/4.0` body
 *  (docs.higgsfield.ai/docs/models/cinema-studio-4/generate, 2026-12-25). */
export const zCinemaStudioBody = z.object({
    prompt: z.string().regex(/\S/, "must not be blank").describe(
        "The shot. Point at references with one-based tokens such as " +
            "<<<image_1>>>, <<<video_1>>> and <<<audio_1>>>.",
    ),
    duration: z.number().int().min(4).max(30).describe(
        "Seconds of video, 4 to 30. Sets the price.",
    ).optional(),
    resolution: z.enum(["480p", "720p"]).describe(
        "Output resolution. Sets the price.",
    ).optional(),
    aspect_ratio: z.enum(["16:9", "4:3", "1:1", "3:4", "9:16", "21:9"])
        .describe("Higgsfield defaults to 16:9.").optional(),
    image_urls: z.array(zMediaUrl("a character, object or scene reference"))
        .max(30).describe(
            "Up to 30 reference images: a first look to animate, or the same " +
                "character from several angles to keep them consistent.",
        ).optional(),
    video_urls: z.array(zMediaUrl("a reference video")).max(10).describe(
        "Up to 10 reference videos. Their length, up to 30 seconds in all, is " +
            "billed too, at a lower rate for the whole request.",
    ).optional(),
    audio_urls: z.array(zMediaUrl("a reference audio file")).max(10).describe(
        "Up to 10 reference audio files.",
    ).optional(),
    generate_audio: z.boolean().describe(
        "Make sound with the video. Higgsfield defaults to true.",
    ).optional(),
    camera_movement: z.enum([
        "snorricam",
        "robot-arm",
        "tilt-up",
        "rack-focus",
        "tilt-down",
        "pov",
        "pan-left",
        "crane-up",
        "pan-right",
        "crane-down",
        "side-tracking",
        "pedestal-up",
        "pedestal-down",
        "handheld",
        "tracking",
        "drone-orbit",
        "dolly-zoom",
        "aerial-pullback",
        "static-shot",
        "bullet-time",
        "whip-pan",
        "slow-zoom-in",
        "arc-left",
        "slow-zoom-out",
        "arc-right",
        "truck-right",
        "dolly-in",
        "truck-left",
        "dolly-out",
        "slider-right",
        "crush-zoom",
        "slider-left",
        "helicopter-shot",
    ]).describe("Camera move for the shot. Omit to let the director choose.")
        .optional(),
    camera_model: z.enum(["modern", "35mm-film", "8mm-film", "dv-camcorder"])
        .describe("Camera look. Omit to let the director choose.").optional(),
    camera_lens: z.enum([
        "clean-sharp",
        "anamorphic",
        "vintage-anamorphic",
        "warm-vintage",
        "halation-vintage",
    ]).describe("Lens character. Omit to let the director choose.").optional(),
    camera_aperture: z.enum(["f14-wide-open", "f4-moderate", "f11-deep-focus"])
        .describe(
            "Depth of field, by its preset name. Omit to let the director choose.",
        ).optional(),
    light: z.enum([
        "silhouette",
        "practicals",
        "window",
        "overhead-fall",
        "contre-jour",
        "soft-cross",
    ]).describe("Lighting setup. Omit to let the director choose.").optional(),
    genre: z.enum(["epic", "drama", "noir", "comedy", "horror", "action"])
        .describe(
            "Genre the direction follows. Omit to let the director choose.",
        ).optional(),
    era: z.enum(["1960s", "1980s", "1990s", "2000s", "2020s"]).describe(
        "Decade the picture looks shot in. Omit to let the director choose.",
    ).optional(),
    pacing: z.enum(["chaotic", "dynamic", "calm", "single-shot"]).describe(
        "Rhythm of the edit. Omit to let the director choose.",
    ).optional(),
    color_palette: z.enum([
        "static-noon",
        "twilight-fable",
        "back-row-kissing-seats",
        "on-the-other-side-of-the-porthole",
        "the-emerald-ambush",
        "highway-standoff",
        "the-faded-fresco",
        "oil-ochre",
        "the-mountain-convent",
        "ghost-in-the-code",
        "pink-velvet",
        "two-days-to-the-horizon",
        "industrial-fog",
        "stairs-go-up",
        "field-post",
        "home-is-the-next-gas-station",
        "glossy-flesh",
        "the-crimson-ballet",
        "neon-rain-at-midnight",
        "the-morning-after-rain",
        "the-iron-borough",
        "the-ground",
        "the-investigation",
        "turquoise-mirage",
        "a-dream-in-color",
        "breakfast-on-schedule",
        "favela-gold",
        "a-hotel-for-one",
        "after-dark",
        "crimson-vigi",
        "the-neighbors-saw-everything",
        "the-grey-channel",
        "mirage-at-noon",
        "bubblegum-boulevard",
        "yellow-room",
        "the-earth-keeps-things-reluctantly",
        "tropic-fever-dream",
        "bioluminescent-night",
        "dont-turn-it-off-im-watching",
        "the-silk-curtain-falls",
        "the-butterfly",
        "playtime",
        "wallpaper-romance",
        "overtime",
        "the-way-home-is-longer",
        "everyone-speaks-in-whispers",
        "runaway-summer",
        "amber-wasteland",
        "the-circus",
        "gasoline-sunset",
    ]).describe(
        "Color grade, by its preset name. Omit to let the director choose.",
    ).optional(),
}).strict();
