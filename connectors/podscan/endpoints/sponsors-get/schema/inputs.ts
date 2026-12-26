import { z } from "zod";
import { zSponsorId } from "../../../schema/common.ts";

/** GET /sponsors/{sponsor} */
export const zPathParams = z.strictObject({
    sponsor: zSponsorId,
});
