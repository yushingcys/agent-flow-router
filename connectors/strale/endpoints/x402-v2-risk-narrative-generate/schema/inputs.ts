import { z } from "zod";

/** Strale `risk-narrative-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    check_results: z.record(z.string(), z.unknown()).describe(
        "Structured check results from upstream capabilities",
    ),
    context: z.enum(["kyb", "invoice_fraud"]).describe(
        "Context for the risk assessment (kyb or invoice_fraud)",
    ),
});
