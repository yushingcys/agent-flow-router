import { z } from "zod";
import { zPrototypeBody } from "../../../schema/creative-lab.ts";

export const zLampPrototypeBody = zPrototypeBody.extend({
    image_subject: z.enum(["character", "landscape"]).describe(
        "character (Meshy's default): one character or object. landscape: an " +
            "outdoor scene or panorama.",
    ).optional(),
}).strict();
