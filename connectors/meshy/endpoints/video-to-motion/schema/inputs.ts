import { z } from "zod";

/** `POST /v2/video-to-motion` body (v2 OpenAPI, 2026-12-25). */
export const zVideoToMotionBody = z.object({
    video_url: z.string()
        .regex(/^https:\/\/\S+$/, "must be a public https:// URL")
        .describe(
            "Public https:// URL of an MP4, MOV or AVI video of one person " +
                "moving: 2 to 60 seconds, up to 200 MB, 24 to 120 fps, each " +
                "side 300 to 4096 pixels. Best with the whole body in frame, " +
                "starting from standing, on a plain background.",
        ),
}).strict();
