import { z } from "zod";

/** Strale `webhook-test-payload` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    event_type: z.string(),
    service: z.string().describe("stripe/github/slack/twilio/sendgrid/shopify"),
});
