import { z } from "zod";
import { zCountryCode } from "../../../schema/common.ts";

/** GET /charts/countries/{countryCode}/trending */
export const zPathParams = z.strictObject({
    countryCode: zCountryCode,
});
