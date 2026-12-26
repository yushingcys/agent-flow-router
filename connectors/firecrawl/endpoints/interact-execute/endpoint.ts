import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSessionPath } from "../../schema/interact.ts";

/** `POST /v2/interact/{sessionId}/execute` - run code in your session. */
export default defineEndpoint({
    meta: {
        displayName: "Run Code in Interact Browser",
        summary:
            "Run Playwright or agent-browser code in a browser session you own.",
        description: "Run code in a browser session you own: Playwright in " +
            "Node or Python, with `page` ready to use, or bash with the " +
            "agent-browser CLI (`agent-browser open <url>`, `snapshot`, " +
            "`click @e5`, `scrape`). The browser keeps its state between " +
            "calls. Returns stdout, stderr, `result` and exitCode. Free on " +
            "its own - the session's minutes are what bills.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/browser-execute",
        categories: ["browser-automation"],
        notes: [
            "Code that fails is NOT an HTTP error: the response is 200 with " +
            "`error`, stderr and a non-zero exitCode. `killed` means it hit " +
            "the timeout.",
            "In Node the last expression's value comes back in `result`; " +
            "in Python print what you need.",
            "Files in the sandbox are lost when the session ends.",
        ],
    },
    endpoint: "/interact/execute",
    request: { method: "POST", path: "/interact/{sessionId}/execute" },
    input: {
        schema: {
            pathParams: zSessionPath,
            body: z.object({
                code: z.string().min(1).max(100_000).describe(
                    "The code or bash command to run.",
                ),
                language: z.enum(["node", "python", "bash"]).describe(
                    "Language of `code` (default node). Use bash for " +
                        "agent-browser commands.",
                ).optional(),
                timeout: z.number().int().min(1).max(300).describe(
                    "Kill the code after this many seconds (1-300).",
                ).optional(),
            }).strict(),
        },
    },
    // above the vendor's own 300 s execution ceiling
    timeouts: { requestMs: 310_000, runMs: 320_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        uses: [{
            id: "firecrawl/interact-session",
            key: "$.pathParams.sessionId",
        }],
    },
});
