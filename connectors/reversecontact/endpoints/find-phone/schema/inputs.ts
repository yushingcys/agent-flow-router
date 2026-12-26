import { z } from "zod";
import {
    CONTACT_REF_DESCRIPTION,
    contactRefShapes,
} from "../../../schema/common.ts";

/** POST /v2/contact/phone body (spec `ContactPhoneBody`), one arm per accepted
 *  identity. `webhookUrl` is not carried: the engine polls. */
export const zFindPhoneBody = z.union([
    z.object(contactRefShapes[0]).strict(),
    z.object(contactRefShapes[1]).strict(),
    z.object(contactRefShapes[2]).strict(),
    z.object(contactRefShapes[3]).strict(),
]).describe(CONTACT_REF_DESCRIPTION);
