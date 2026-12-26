import { z } from "zod";

/** Strale `ens-reverse-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    address: z.string().describe("Ethereum wallet address (0x...)"),
});
