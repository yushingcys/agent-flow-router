import { z } from "zod";
import {
    markdownOptionFields,
    zPageUrl,
    zTimeoutOpts,
    zZdr,
} from "../../../schema/common.ts";

/**
 * `/parse` request body — parse a file at a public http(s) URL (PDF, Word,
 * Excel, PowerPoint, CSV, images, code, data, 60+ formats) into clean
 * Markdown, routed through `POST /v1/web/scrape` with `formats: { markdown:
 * true }` and `sharedParams.parsers.pdf` for page ranges and scanned-PDF OCR.
 */
export const zParseBody = z.object({
    url: zPageUrl.describe(
        "Public http(s) URL of the file to parse (PDF, DOCX, XLSX, PPTX, " +
            "CSV, images, code, data, or 60+ other formats).",
    ),
    ocr: z.boolean().describe(
        "Read scanned PDF pages with OCR (+1 credit per recovered page on a " +
            "fresh fetch). Default false.",
    ).optional(),
    startPage: z.number().int().min(1).describe(
        "First 1-based PDF page to parse.",
    ).optional(),
    endPage: z.number().int().min(1).describe(
        "Last 1-based PDF page to parse. Must be at least startPage.",
    ).optional(),
    includeLinks: markdownOptionFields.includeLinks.optional(),
    includeImages: markdownOptionFields.includeImages.optional(),
    mainContentOnly: markdownOptionFields.useMainContentOnly.optional(),
    country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter proxy country code, such as 'US'.",
    ).optional(),
    headers: z.record(z.string(), z.string().max(8192)).describe(
        "HTTP headers to send when fetching the file URL (for signed or " +
            "header-gated links). Requests with headers skip the cache.",
    ).optional(),
    maxAgeMs: z.number().int().min(0).max(31536000000).describe(
        "Reuse a cached parse younger than this many milliseconds. Default " +
            "259200000 (3 days), max 1 year. Set 0 to always fetch fresh.",
    ).optional(),
    zdr: zZdr.optional(),
    timeoutOpts: zTimeoutOpts.optional(),
}).strict();
