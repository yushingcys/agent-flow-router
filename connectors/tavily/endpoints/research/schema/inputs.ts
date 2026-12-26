import { z } from "zod";

/**
 * POST /research body - docs.tavily.com/documentation/api-reference/endpoint/research
 * (OpenAPI 3.0.3). Faithful vendor mirror (D25); `stream` is omitted (SSE
 * streaming is not exposed over JSON REST) and stripped defensively in
 * `input.toRequest`.
 */
export const zTavilyResearchFile = z.looseObject({
    name: z.string().min(1).describe(
        "Filename including its extension ('.txt', '.md', or '.json').",
    ),
    data: z.string().min(1).describe("Base64-encoded file contents."),
    type: z.enum(["base64"]).describe(
        "Encoding of the `data` field (must be 'base64').",
    ).optional(),
});

export const zTavilyResearchBody = z.looseObject({
    input: z.string().min(1).describe(
        "The research task or question to investigate.",
    ),
    model: z.enum(["mini", "pro", "auto"]).describe(
        "Research agent model. 'mini' (4-110 credits) is fast and targeted for " +
            "narrow questions; 'pro' (15-250 credits) conducts multi-angle " +
            "research across subtopics; 'auto' (vendor default) picks between them.",
    ).optional(),
    output_schema: z.record(z.string(), z.any()).describe(
        "JSON Schema object defining the structured shape of `content` in the " +
            "completed report (must include `properties`, and optionally `required`).",
    ).optional(),
    citation_format: z.enum(["numbered", "mla", "apa", "chicago"]).describe(
        "Citation style in the research report (vendor default 'numbered').",
    ).optional(),
    include_domains: z.array(z.string()).max(20).describe(
        "Soft source preference: domains (including subdomains) the agent " +
            "prioritizes, up to 20 entries.",
    ).optional(),
    exclude_domains: z.array(z.string()).max(20).describe(
        "Hard blocklist: no URL from these domains or their subdomains appears " +
            "in the report, up to 20 entries.",
    ).optional(),
    output_length: z.enum(["short", "standard", "long"]).describe(
        "Target report length (vendor default 'standard').",
    ).optional(),
    files: z.array(zTavilyResearchFile).max(5).describe(
        "Up to 5 base64-encoded '.txt', '.md', or '.json' files (80,000 words " +
            "max combined) for the agent to ground and cite alongside the web.",
    ).optional(),
});
