import { z } from "zod";
import { promptItem, zResolution } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    zFlagshipDuration,
    zFlagshipImageUrl,
} from "../../../schema/flagship.ts";

/** `POST /image-to-video/kling-4.0-flash` body, the vendor mirror (D25).
 *  Docs https://kling.ai/document-api/api/video/4-0-flash/image-to-video. */
export const zImageToVideoKling40FlashBody = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(26_000, FLAGSHIP_PROMPT(26_000, 11_000)),
            z.object({
                type: z.literal("first_frame"),
                url: zFlagshipImageUrl,
            }).strict(),
        ]),
    ).min(1).max(2).describe("One prompt item and one first_frame image."),
    settings: z.object({
        resolution: zResolution(["720p"]).optional(),
        duration: zFlagshipDuration(20).optional(),
    }).strict().optional(),
}).strict();
