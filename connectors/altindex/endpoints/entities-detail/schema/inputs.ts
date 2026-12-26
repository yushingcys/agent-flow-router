import { z } from "zod";
import { zTicker } from "../../../schema/common.ts";

/** GET /entities/detail */
export const zQueryParams = z.strictObject({
    ticker: zTicker.describe("Ticker, like AAPL."),
});
