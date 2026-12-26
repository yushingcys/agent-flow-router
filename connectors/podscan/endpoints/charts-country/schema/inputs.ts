import { z } from "zod";
import { zCountryCode } from "../../../schema/common.ts";

/** GET /charts/countries/{countryCode} */
export const zPathParams = z.strictObject({
    countryCode: zCountryCode,
});
