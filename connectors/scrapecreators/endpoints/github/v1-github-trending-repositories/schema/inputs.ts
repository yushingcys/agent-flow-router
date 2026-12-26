// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/trending/repositories inputs. */
export const zQuery = z.object({
    language: z.string().describe(
        "Optional coding language, e.g. javascript, python, or go.",
    ).optional(),
    since: z.enum(["daily", "weekly", "monthly"]).describe(
        "Trending range: daily, weekly, or monthly. Defaults to daily.",
    ).optional(),
    spoken_language_code: z.string().describe(
        "Optional spoken language code filter, e.g. en.",
    ).optional(),
});
