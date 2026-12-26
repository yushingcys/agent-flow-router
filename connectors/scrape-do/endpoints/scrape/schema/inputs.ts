import { z } from "zod";

/**
 * API-mode parameters (https://scrape.do/documentation, "API Parameters
 * Overview", read 2026-12-25), under the vendor's own names. Not mirrored:
 *   - `token` (the credential) and the deprecated `callback`;
 *   - `customHeaders` / `extraHeaders` / `forwardHeaders`, which forward the
 *     HTTP headers of the call itself, and a caller here has none to send;
 *   - `transparentResponse`, which hides whether Scrape.do or the target
 *     failed, and `pureCookies`, which only changes response headers;
 *   - `sessionId`, whose number space is shared by the whole account.
 */
export const zScrapeQuery = z.object({
    url: z.string().regex(/^https?:\/\/[^\s]+$/).describe(
        "The page to fetch, http or https. Pass it plain; it is encoded for " +
            "you.",
    ),
    super: z.boolean().describe(
        "Use residential and mobile proxies instead of datacenter ones: " +
            "harder to block, 10 credits instead of 1.",
    ).optional(),
    geoCode: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country the request goes out from, e.g. us, gb, de.",
    ).optional(),
    regionalGeoCode: z.enum([
        "europe",
        "asia",
        "africa",
        "oceania",
        "northamerica",
        "southamerica",
    ]).describe("Go out from any country of a region. Needs `super`.")
        .optional(),
    postalcode: z.string().min(1).describe(
        "Go out from a postal code area, without spaces, e.g. 90210 or " +
            "SW1A1AA. Needs `super` and `geoCode`.",
    ).optional(),
    device: z.enum(["desktop", "mobile", "tablet"]).describe(
        "The device type presented to the site. Default desktop.",
    ).optional(),
    setCookies: z.string().min(1).describe(
        "Cookies for the target site: `name=value; name2=value2`.",
    ).optional(),
    disableRedirection: z.boolean().describe(
        "Return the first response instead of following redirects (at most " +
            "10 are followed otherwise).",
    ).optional(),
    timeout: z.number().int().min(5_000).max(120_000).describe(
        "Give up after this many milliseconds. Default 60000.",
    ).optional(),
    retryTimeout: z.number().int().min(5_000).max(55_000).describe(
        "How long one attempt may take before another proxy is tried, in " +
            "milliseconds. Default 15000.",
    ).optional(),
    disableRetry: z.boolean().describe(
        "Return the first attempt's result, good or bad.",
    ).optional(),
    output: z.enum(["raw", "markdown"]).describe(
        "`markdown` converts an HTML page to Markdown. Default raw.",
    ).optional(),
    render: z.boolean().describe(
        "Open the page in a headless browser and run its JavaScript: 5 " +
            "credits, 25 with `super`.",
    ).optional(),
    waitUntil: z.enum([
        "domcontentloaded",
        "networkidle0",
        "networkidle2",
        "load",
    ]).describe("When the rendered page counts as loaded. Needs `render`.")
        .optional(),
    customWait: z.number().int().min(0).max(35_000).describe(
        "Extra milliseconds to wait after the page loads. Needs `render`.",
    ).optional(),
    waitSelector: z.string().min(1).describe(
        "Wait up to 10 seconds for this CSS selector. Needs `render`.",
    ).optional(),
    width: z.number().int().min(1).describe(
        "Browser viewport width in pixels. Default 1920. Needs `render`.",
    ).optional(),
    height: z.number().int().min(1).describe(
        "Browser viewport height in pixels. Default 1080. Needs `render`.",
    ).optional(),
    blockResources: z.boolean().describe(
        "Block CSS, images and fonts while rendering. Default true.",
    ).optional(),
    playWithBrowser: z.string().min(1).describe(
        "Browser actions to run in order, as a JSON array in a string, e.g. " +
            '[{"Action":"Click","Selector":"#more"},{"Action":"Wait",' +
            '"Timeout":2000}]. Actions: Click, RealClick, ClickAndWait, Tap, ' +
            "Hover, Focus, Fill, Select, ScrollX, ScrollY, ScrollTo, Wait, " +
            "WaitSelector, WaitForFunction, WaitForRequestCompletion, " +
            "Execute, RealAction, ScreenShot. Needs `render`.",
    ).optional(),
    returnJSON: z.boolean().describe(
        "Return JSON holding the page content plus its XHR and fetch " +
            "requests. Needs `render`.",
    ).optional(),
    showFrames: z.boolean().describe(
        "Include the content of iframes. Needs `render` and `returnJSON`.",
    ).optional(),
    showWebsocketRequests: z.boolean().describe(
        "Include WebSocket traffic. Needs `render` and `returnJSON`.",
    ).optional(),
    screenShot: z.boolean().describe(
        "Capture the viewport as a base64 image. Renders the page.",
    ).optional(),
    fullScreenShot: z.boolean().describe(
        "Capture the whole page as a base64 image. Renders the page.",
    ).optional(),
    particularScreenShot: z.string().min(1).describe(
        "Capture one element, by CSS selector, as a base64 image. Needs " +
            "`returnJSON`; renders the page.",
    ).optional(),
}).strict();
