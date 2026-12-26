import { z } from "zod";

/** `POST /v2/text-to-motion` body (v2 OpenAPI, 2026-12-25). */
export const zTextToMotionBody = z.object({
    prompt: z.string().min(1).max(400).describe(
        "The motion, such as: A person waves with the right hand, then takes " +
            "a bow.",
    ),
    duration: z.number().min(2).max(10).multipleOf(0.5).describe(
        "Clip length in seconds, 2 to 10 in steps of 0.5.",
    ),
    mode: z.enum(["prime", "swift"]).describe(
        "prime (Meshy's default) returns an FBX clip for 10 credits; swift " +
            "returns a BVH clip for 3.",
    ).optional(),
}).strict();
