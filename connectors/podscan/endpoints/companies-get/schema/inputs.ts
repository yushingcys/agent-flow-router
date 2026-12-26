import { z } from "zod";
import { zCompanyId } from "../../../schema/common.ts";

/** GET /companies/{company} */
export const zPathParams = z.strictObject({
    company: zCompanyId,
});
