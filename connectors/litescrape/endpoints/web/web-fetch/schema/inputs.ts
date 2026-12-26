import { z } from "zod";

/** POST /web/fetch body (https://litescrape.com/docs/web-fetch, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zWebFetchBody = z.object({
    url: z.string().min(1).max(8192).describe(
        "Public http:// or https:// URL to capture, on port 80 or 443 and without credentials.",
    ),
    remove_overlay: z.boolean().describe(
        "Remove modal and cookie-banner overlays from the page.",
    ).optional(),
    detach_invisibles: z.boolean().describe(
        "Drop display:none elements from the page.",
    ).optional(),
    wait_for_selector: z.union([
        z.string().min(1).max(2048),
        z.array(z.string().min(1).max(2048)).min(1).max(16),
    ]).describe(
        "CSS selector to wait for after the page loads, or a list of selectors.",
    ).optional(),
    set_cookies: z.array(z.string().min(3).max(4096)).min(1).max(100).describe(
        "Cookies to set on the page, each in Set-Cookie syntax.",
    ).optional(),
    user_agent: z.string().min(1).max(1024).describe(
        "User-Agent sent with the page request.",
    ).optional(),
    inject_page_script: z.array(z.string().min(1).max(8192)).min(1).max(8)
        .describe("Scripts, as source or URLs, to run in the main frame.")
        .optional(),
    inject_frame_script: z.array(z.string().min(1).max(8192)).min(1).max(8)
        .describe("Scripts, as source or URLs, to run in every frame.")
        .optional(),
    page_timeout: z.number().int().min(1).max(90).describe(
        "Allow 1 to 90 seconds for the page to load. The default is 15 seconds. The request timeout can shorten this window.",
    ).optional(),
    locale: z.string().min(2).max(64).regex(
        /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/,
    ).describe("Browser locale as a language tag, such as en-US.").optional(),
    referer: z.string().min(1).max(8192).describe(
        "HTTP(S) URL sent as the Referer.",
    ).optional(),
    assert_status_code: z.number().int().min(100).max(599).describe(
        "Expected HTTP status of the page; any other status fails the request.",
    ).optional(),
    viewport: z.object({
        width: z.number().int().min(1).max(4096).describe(
            "Viewport width in CSS pixels, 1-4,096. Required.",
        ),
        height: z.number().int().min(1).max(4096).describe(
            "Viewport height in CSS pixels, 1-4,096. Required.",
        ),
        device_scale_factor: z.number().gt(0).max(4).describe(
            "Device pixel ratio, greater than 0 and at most 4.",
        ).optional(),
        is_mobile: z.boolean().describe("Emulate a mobile device.").optional(),
        is_landscape: z.boolean().describe("Use landscape orientation.")
            .optional(),
        has_touch: z.boolean().describe("Emulate touch support.").optional(),
    }).strict().describe("Browser viewport size, 1280 x 1280 when omitted.")
        .optional(),
    robots_txt: z.string().min(1).max(256).describe(
        "User agent to check against the site's robots.txt; disallowed URLs are rejected.",
    ).optional(),
    respond_timing: z.enum([
        "html",
        "visible-content",
        "mutation-idle",
        "resource-idle",
        "media-idle",
        "network-idle",
    ]).describe("Page readiness condition to reach before responding.")
        .optional(),
    respond_with: z.string().min(3).max(64).describe(
        "Output format: content (main content as Markdown), markdown (whole page), html, text, frontmatter, or a '+' combination such as markdown+frontmatter.",
    ).optional(),
    with_links_summary: z.union([z.boolean(), z.literal("all")]).describe(
        "true, false or all: add a links list to the response.",
    ).optional(),
    with_images_summary: z.boolean().describe(
        "Add an images list to the response.",
    ).optional(),
    retain_images: z.enum(["none", "all", "alt"]).describe(
        "Images to keep: all (default), alt (alt text only) or none.",
    ).optional(),
    retain_links: z.enum(["none", "all", "text", "gpt-oss"]).describe(
        "Links to keep: all (default), text (link text only), none, or gpt-oss (citation format with a links summary).",
    ).optional(),
    retain_media: z.enum(["none", "text", "link", "image", "html"]).describe(
        "How video, audio and embedded video appear: none, text, link (default), image or html.",
    ).optional(),
    preset: z.enum(["reader", "index", "research", "agent", "spider"]).describe(
        "Option preset. Fills only the options the request leaves unset.",
    ).optional(),
    no_gfm: z.union([z.boolean(), z.literal("table")]).describe(
        "true, false or table: disable GitHub-flavored Markdown, or only its tables.",
    ).optional(),
    target_selector: z.union([
        z.string().min(1).max(2048),
        z.array(z.string().min(1).max(2048)).min(1).max(16),
    ]).describe(
        "CSS selector of the content to extract, or a list of selectors.",
    ).optional(),
    remove_selector: z.union([
        z.string().min(1).max(2048),
        z.array(z.string().min(1).max(2048)).min(1).max(16),
    ]).describe(
        "CSS selector of content to remove before extraction, or a list of selectors.",
    ).optional(),
    keep_img_data_url: z.boolean().describe(
        "Keep inline data: images in Markdown.",
    ).optional(),
    with_iframe: z.union([z.boolean(), z.literal("quoted")]).describe(
        "true, false or quoted: include iframe content before extraction.",
    ).optional(),
    with_shadow_dom: z.boolean().describe(
        "Include open shadow DOM content before extraction.",
    ).optional(),
    with_redirect_chain: z.boolean().describe(
        "Include the redirect chain in redirect_chain, one hop per URL and status.",
    ).optional(),
    engine: z.enum(["auto", "browser", "curl"]).describe(
        "auto uses a browser only when needed, browser always renders JavaScript, and curl never does.",
    ).optional(),
    token_budget: z.number().int().min(1).max(10000000).describe(
        "Reject the page when its token count exceeds this budget.",
    ).optional(),
    markdown: z.object({
        heading_style: z.enum(["setext", "atx"]).describe(
            "Markdown heading style: setext (underlined) or atx (# prefixed).",
        ).optional(),
        hr: z.string().min(1).max(128).describe(
            "Markdown used for horizontal rules, 1-128 characters.",
        ).optional(),
        bullet_list_marker: z.enum(["-", "+", "*"]).describe(
            "Marker for bulleted list items.",
        ).optional(),
        em_delimiter: z.enum(["_", "*"]).describe("Delimiter for emphasis.")
            .optional(),
        strong_delimiter: z.enum(["__", "**"]).describe(
            "Delimiter for strong emphasis.",
        ).optional(),
        link_style: z.enum(["inlined", "referenced", "discarded"]).describe(
            "How links are written: inlined, referenced (reference-style) or discarded.",
        ).optional(),
        link_reference_style: z.enum([
            "full",
            "collapsed",
            "shortcut",
            "discarded",
        ]).describe("Reference format when link_style is referenced.")
            .optional(),
    }).strict().describe("Markdown formatting options.").optional(),
    markdown_chunking: z.enum([
        "true",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "structured",
        "s1",
        "s2",
        "s3",
        "s4",
        "s5",
    ]).describe(
        "true, h1-h5, structured or s1-s5: split the Markdown and return chunks.",
    ).optional(),
    max_tokens: z.number().int().min(500).max(10000000).describe(
        "Trim content to this many tokens.",
    ).optional(),
    base: z.enum(["initial", "final"]).describe(
        "Resolve relative links against the requested URL (initial, default) or the final URL after redirects (final).",
    ).optional(),
}).strict();
