import { z } from "zod";
import { genjutsuFields } from "../../../schema/genjutsu.ts";
import { zMediaUrl } from "../../../schema/media.ts";

/** `POST /higgsfield/genjutsu/restyle/v1.0` body (2026-12-25). */
export const zGenjutsuBody = z.object({
    ...genjutsuFields,
    preset_id: z.uuid().describe(
        "The style, by an id from the styles endpoint.",
    ),
    image_urls: z.array(zMediaUrl("a character reference")).max(5).describe(
        "Up to five character images. Omit to restyle the people already in " +
            "the video.",
    ).optional(),
}).strict();
