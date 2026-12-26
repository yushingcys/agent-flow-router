import { z } from "zod";

/** Strale `hr-candidate-screen` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    email: z.string().describe("Candidate email (optional)").optional(),
    phone_number: z.string().describe("Candidate phone (optional)").optional(),
    resume_text: z.string().describe("Resume/CV text content"),
});
