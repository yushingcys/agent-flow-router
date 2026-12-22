import { z } from "zod";

/** Limited-partner filters - fundmomentum.vc/openapi.json and
 *  /_api/mcp-tools (read 2026-12-22). */
export const zLpFilterQueryParams = z.looseObject({
    country: z.string().describe(
        "Country of the LP's headquarters, spelled out in full.",
    ).optional(),
    lp_type: z.enum([
        "Pension fund",
        "Insurer",
        "Foundation / Endowment",
        "University / Research",
        "Bank",
        "Public / State institution",
        "Sovereign wealth fund",
        "Fund-of-Funds",
        "Asset manager / Investment firm",
        "Family office / Holding",
        "Corporate / Strategic",
        "Impact investor",
        "Investment vehicle",
        "Individual / Angel",
        "Institutional LP",
    ]).describe("Kind of limited partner.").optional(),
});
