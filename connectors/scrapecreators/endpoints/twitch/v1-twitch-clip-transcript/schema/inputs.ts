// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/twitch/clip/transcript inputs. */
export const zQuery = z.object({
    url: z.string().describe("Twitch clip URL"),
    allow_long_transcription: z.boolean().describe(
        "Paid opt-in, enabled only by the literal query value 'true' (allow_long_transcription=true). Defaults to false when omitted; other values do not enable paid mode. By default, successful AI transcription of videos up to 120 seconds (two minutes, inclusive) costs a flat 1 credit per request. Over 1...",
    ).optional(),
    use_ai_as_fallback: z.boolean().describe(
        "Use paid AI only when native captions are unavailable. Defaults to false. By default, successful AI transcription of videos up to 120 seconds (two minutes, inclusive) costs a flat 1 credit per request. Over 120 seconds, videos cannot be AI-transcribed by default. Set allow_long_transcription=true...",
    ).optional(),
});
