import { z } from "zod";
import {
    CONTACT_REF_DESCRIPTION,
    contactRefShapes,
} from "../../../schema/common.ts";

const zEmailType = z.enum(["professional", "personal", "any"]).describe(
    "Kind of email to find: professional (when omitted), " +
        "personal, or any to accept either.",
);

/** POST /v2/contact/email body (spec `ContactEmailBody`), one arm per accepted
 *  identity. `webhookUrl` is not carried: the engine polls. */
export const zFindEmailBody = z.union([
    z.object({ ...contactRefShapes[0], emailType: zEmailType.optional() })
        .strict(),
    z.object({ ...contactRefShapes[1], emailType: zEmailType.optional() })
        .strict(),
    z.object({ ...contactRefShapes[2], emailType: zEmailType.optional() })
        .strict(),
    z.object({ ...contactRefShapes[3], emailType: zEmailType.optional() })
        .strict(),
]).describe(CONTACT_REF_DESCRIPTION);
