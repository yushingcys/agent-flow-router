import { defineEndpoint, type Json, Unit, UsageModelKind } from "@shared/core";
import { zScrapeQuery } from "./schema/inputs.ts";

/**
 * `GET https://api.scrape.do/?url=...` - fetch one page.
 *
 * A lifecycle rather than a relay for two reasons: the real cost is a
 * response HEADER, and a target's own 400 / 404 / 410 is a successful,
 * charged fetch that must settle as one. Any answer Scrape.do charged for
 * completes as 200 with the site's status in `statusCode`; an uncharged
 * failure stays a provider error.
 */
export default defineEndpoint({
    meta: {
        displayName: "Scrape.do Scrape",
        summary:
            "Fetch a page through rotating proxies as HTML or Markdown, with optional JavaScript rendering.",
        description: "Fetch one public URL and get its content back. " +
            "Anti-bot checks and captchas are handled and blocked attempts " +
            "are retried on new addresses. Choose the exit country, " +
            "switch to residential proxies with `super`, render JavaScript " +
            "with `render`, run clicks and scrolls with `playWithBrowser`, " +
            "ask for Markdown, or take a screenshot. A normal request costs " +
            "1 credit, `render` 5, `super` 10, both 25; some large sites " +
            "have their own rate.",
        docsUrl: "https://scrape.do/documentation",
        categories: ["web-scraping"],
        notes: [
            "`statusCode` is the TARGET's status: a 200 run can carry a 404 " +
            "page. Scrape.do charges for 2xx, 400, 404 and 410 pages and " +
            "nothing for blocked or failed requests.",
            "Some domains always use a stronger setup and cost more, e.g. " +
            "google.* and capterra.com 10 credits, g2.com 25, linkedin.com " +
            "30, shein.* 50, jd.com 75, shopee.* 100, sainsburys.co.uk 200.",
            "Use only one of screenShot, fullScreenShot and " +
            "particularScreenShot; particularScreenShot cannot be combined " +
            "with playWithBrowser.",
            "A response body is limited to 4 MB, or 2 MB with `super`.",
        ],
    },
    endpoint: "/scrape",
    request: { method: "GET", path: "/" },
    input: { schema: { queryParams: zScrapeQuery } },
    lifecycle: {
        start: async ({ utils }) => {
            let res;
            try {
                res = await utils.request();
            } catch {
                // The transport's message can quote the URL, and the URL
                // carries the account token: never let it through.
                throw new Error("Scrape.do did not answer in time");
            }
            const header = Number(res.headers["scrape.do-request-cost"]);
            const cost = Number.isFinite(header) && header > 0 ? header : 0;
            const ok = res.status >= 200 && res.status < 300;
            if (!ok && cost === 0) {
                return {
                    kind: "COMPLETED",
                    httpStatus: res.status,
                    output: res.body,
                };
            }
            const finalUrl = res.headers["scrape.do-resolved-url"];
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                ...(ok ? {} : { providerHttpStatus: res.status }),
                output: {
                    statusCode: res.status,
                    ...(finalUrl !== undefined ? { finalUrl } : {}),
                    content: res.body,
                } as Json,
                ...(cost > 0 ? { state: { data: { cost } } } : {}),
            };
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            description: "1 normal, 5 rendered, 10 residential, 25 both; " +
                "some domains have their own rate",
            consumes: { credit: "default", amount: 1 },
        },
        /** The published table: the request's mode, raised to the target
         *  domain's own rate. carsales.com.au is 25 to 200, held at 200. */
        estimate: ({ data }) => {
            const q = data.input.queryParams;
            const rendered = q.render === true || q.screenShot === true ||
                q.fullScreenShot === true ||
                q.particularScreenShot !== undefined;
            const base = q.super === true
                ? (rendered ? 25 : 10)
                : rendered
                ? 5
                : 1;
            const host = "." + q.url.replace(/^https?:\/\//, "")
                .split(/[/?#]/)[0].split("@").slice(-1)[0].split(":")[0]
                .toLowerCase();
            const rates = Object.entries({
                "google.": 10,
                "idealista.": 10,
                "akakce.com": 10,
                "capterra.com": 10,
                "hermes.com": 10,
                "leboncoin.fr": 10,
                "mouser.com": 10,
                "lowes.com": 10,
                "cineworld.co.uk": 20,
                "fastpeoplesearch.com": 25,
                "g2.com": 25,
                "leroymerlin.fr": 25,
                "mscdirect.com": 25,
                "naver.com": 25,
                "nordstrom.": 25,
                "realestate.com.au": 25,
                "therealreal.com": 25,
                "linkedin.com": 30,
                "chewy.com": 50,
                "shein.": 50,
                "aircanada.com": 75,
                "jd.com": 75,
                "shopee.": 100,
                "carsales.com.au": 200,
                "sainsburys.co.uk": 200,
            });
            const own = rates.filter(([domain]) =>
                domain.endsWith(".")
                    ? host.includes("." + domain)
                    : host.endsWith("." + domain)
            ).map(([, rate]) => rate);
            return { counts: { CREDIT: Math.max(base, ...own) } };
        },
        /** The vendor's own figure. It is on every charged response, so an
         *  answer without it was not charged. */
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT: utils.json.optionalNum(
                    data.lifecycle?.state.data ?? {},
                    "$.cost",
                ) ?? 0,
            },
        }),
    },
});
