import { z } from "zod";
import { zPrototypeBody } from "../../../schema/creative-lab.ts";

export const zKeychainPrototypeBody = zPrototypeBody.extend({
    name_text: z.string().max(10).describe(
        "Name shown on the keychain's face as a flat colored detail, up to 10 " +
            "characters.",
    ).optional(),
}).strict();
