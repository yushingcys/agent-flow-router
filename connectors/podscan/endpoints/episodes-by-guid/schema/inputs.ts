import { z } from "zod";
import {
    zEpisodeVersionOptions,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /episodes/search/by/guid */
export const zQueryParams = z.strictObject({
    guid: z.string().min(1).describe("One guid. Send this or guids.")
        .optional(),
    guids: z.string().min(1).describe(
        "Up to 50 guids, comma-separated. Wins over guid.",
    ).optional(),
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
