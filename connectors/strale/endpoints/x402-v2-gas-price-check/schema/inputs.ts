import { z } from "zod";

/** Strale `gas-price-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    chain_id: z.string().describe(
        "Chain ID: 1 (Ethereum), 137 (Polygon PoS) or 56 (BNB Smart Chain). Rollups are refused. Default: 1",
    ).optional(),
});
