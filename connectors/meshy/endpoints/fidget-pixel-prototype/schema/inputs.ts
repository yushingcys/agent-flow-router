import { z } from "zod";
import { zImageUrl } from "../../../schema/common.ts";

export const zFidgetPixelPrototypeBody = z.object({
    image_url: zImageUrl("the photo to turn into pixel art"),
    type: z.enum(["person", "other"]).describe(
        "What the photo shows: person draws a chibi pixel sprite, other a " +
            "bead-art icon (pets, objects, logos, landscapes).",
    ),
}).strict();
