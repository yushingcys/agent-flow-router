import { z } from "zod";
import {
    zEpisodeVersionOptions,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /episodes/search/by/enclosure-url */
export const zQueryParams = z.strictObject({
    enclosure_url: z.string().min(1).describe(
        "One audio url. Send this or enclosure_urls.",
    ).optional(),
    enclosure_urls: z.string().min(1).describe(
        "Up to 50 audio urls, comma-separated. Wins over enclosure_url.",
    ).optional(),
    fuzzy_match: z.boolean().describe(
        "false compares urls exactly (default true).",
    ).optional(),
    cache_only: z.boolean().describe(
        "true answers from the fast cache only and can miss episodes. Needs " +
            "fuzzy_match.",
    ).optional(),
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
