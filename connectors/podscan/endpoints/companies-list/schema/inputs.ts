import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /companies */
export const zQueryParams = z.strictObject({
    search: z.string().max(120).describe("Name, alias or ticker.").optional(),
    ticker: z.string().max(12).describe("Exact ticker, like NVDA.").optional(),
    exchange: z.string().max(12).describe("Exchange code, like NASDAQ or NYSE.")
        .optional(),
    status: z.enum(["active", "delisted"]).describe("Listing status.")
        .optional(),
    security_type: z.string().max(40).describe(
        "Security type, like common_stock or etf.",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
