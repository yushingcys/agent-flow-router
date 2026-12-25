import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zWebFetchBody } from "./schema/inputs.ts";

/** POST /web/fetch - Fetch Page Content. */
export default defineEndpoint({
    meta: {
        displayName: "Fetch Page Content",
        summary: "Get a web page as Markdown, HTML or plain text.",
        description:
            "Get a web page as Markdown, HTML or plain text. Returns the page as content, markdown, html, or text, with its title and metadata.",
        docsUrl: "https://litescrape.com/docs/web-fetch",
        categories: ["web-scraping"],
    },
    request: { method: "POST", path: "/web/fetch" },
    input: { schema: { body: zWebFetchBody } },
    usage: {
        /** One Litescrape credit per call that returned a result group (the
         *  flat card cited in provider.ts). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "calls with results",
            description: "calls whose response carried a result group",
            consumes: { credit: "default", amount: 1 },
        },
        /** 1 when a documented result group is non-empty and the vendor's
         *  `billed` flag does not say the call was free. */
        evidence: ({ data, utils }) => {
            const hit = ["content", "markdown", "html", "text"].some((key) => {
                const value = utils.json.optionalGet(data.output, "$." + key);
                if (value === undefined || value === null) return false;
                return typeof value === "object"
                    ? Object.keys(value).length > 0
                    : value !== "";
            });
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
