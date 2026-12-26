/**
 * deno task anyapi:scaffold
 *
 * AUTHORING-TIME generator for connectors/anyapi/endpoints/** and
 * connectors/anyapi/schema/shared.ts: one endpoint per SKU in AnyAPI's
 * public catalog, with
 *
 *   - the body schema mirrored from AnyAPI's OpenAPI document
 *     (api.getanyapi.com/openapi.json, keyless);
 *   - the rate card from its catalog (api.getanyapi.com/catalog):
 *     `pricing.from`, the offer default routing serves at, plus every
 *     opt-in addon any of the SKU's lanes sells.
 *
 * Id = `anyapi#<sku>`; the wire path is `/v1/run/<sku>`. SKUs the OpenAPI
 * document marks "staged" are absent from the catalog and so are skipped.
 * Output is committed and reviewed; refresh = re-run, then read the diff.
 * A new platform needs a CATEGORIES entry: the script stops until it has one.
 */
import { join } from "@std/path";
import { REPO_ROOT } from "./lib.ts";

const ORIGIN = "https://api.getanyapi.com";
const ROOT = join(REPO_ROOT, "connectors", "anyapi");
const OUT = join(ROOT, "endpoints");
const SHARED_FILE = join(ROOT, "schema", "shared.ts");
const MAX_DEPTH = 4;
/** The provider's own request timeout (connectors/anyapi/provider.ts). */
const DEFAULT_TIMEOUT_MS = 120_000;

/** Leaf category by SKU, else by platform (the part before the dot). */
const CATEGORIES: Record<string, string> = {
    ahrefs: "seo",
    airbnb: "hotels",
    alibaba: "alibaba-com",
    alibaba_1688: "1688",
    aliexpress: "aliexpress",
    amazon: "amazon",
    appstore: "app-stores",
    asos: "asos",
    baidu: "web-search",
    bestbuy: "bestbuy",
    bilibili: "bilibili",
    "bing.copilot": "ai-search",
    bing: "web-search",
    bluesky: "bluesky",
    booking: "hotels",
    brave: "web-search",
    capterra: "software-reviews",
    cards: "reference-data",
    chatgpt: "ai-search",
    coinmarketcap: "token-prices",
    "company_enrichment.aviato_financials": "funding-data",
    "company_enrichment.aviato_funding_rounds": "funding-data",
    "company_enrichment.aviato_web_traffic": "web-traffic",
    company_enrichment: "company-enrichment",
    company_identify: "company-enrichment",
    company_search: "company-enrichment",
    congress: "government-data",
    contact_enrichment: "people-enrichment",
    douyin: "douyin",
    duckduckgo: "web-search",
    ebay: "ebay",
    email: "people-enrichment",
    email_finding: "people-enrichment",
    email_verification: "data-validation",
    etsy: "etsy",
    facebook: "facebook",
    fiverr: "jobs",
    g2: "software-reviews",
    gemini: "ai-search",
    github: "github",
    "glassdoor.jobs": "jobs",
    glassdoor: "company-reviews",
    "google.ai_mode": "ai-search",
    "google.ai_overview": "ai-search",
    "google.ai_overview_preview": "ai-search",
    "google.events": "events",
    "google.images": "image-search",
    "google.job": "jobs",
    "google.jobs": "jobs",
    "google.lens": "image-search",
    "google.local_services": "maps",
    "google.news": "news-search",
    "google.patents": "patents",
    "google.scholar": "academic-search",
    "google.videos": "video-search",
    google: "web-search",
    google_ads: "ads",
    google_finance: "equities",
    google_flights: "flights",
    google_hotels: "hotels",
    google_shopping: "google-shopping",
    hackernews: "hackernews",
    ikea: "ikea",
    "indeed.company": "company-reviews",
    "indeed.company_reviews": "company-reviews",
    indeed: "jobs",
    instagram: "instagram",
    job_search: "jobs",
    levels: "jobs",
    linkedin: "linkedin",
    linktree: "people-enrichment",
    maps: "maps",
    mercari: "mercari",
    mobile_phone: "people-enrichment",
    "naver.news": "news-search",
    naver: "web-search",
    nextdoor: "maps",
    people_search: "people-enrichment",
    perplexity: "ai-search",
    person: "people-enrichment",
    person_enrichment: "people-enrichment",
    pexels: "image-search",
    pinterest: "pinterest",
    playstore: "app-stores",
    polymarket: "prediction-markets",
    property_records: "real-estate",
    realtor: "real-estate",
    reddit: "reddit",
    redfin: "real-estate",
    rednote: "xiaohongshu",
    samsclub: "sams-club",
    sec: "equities",
    semrush: "seo",
    "seo.domain_technologies": "domain-intelligence",
    "seo.domains_by_technology": "domain-intelligence",
    "seo.llm_mentions": "geo",
    "seo.llm_top_brands": "geo",
    "seo.llm_top_domains": "geo",
    "seo.llm_top_pages": "geo",
    seo: "seo",
    shein: "shein",
    shopify: "shopify",
    similarweb: "web-traffic",
    slickdeals: "slickdeals",
    snapchat: "snapchat",
    spotify: "spotify",
    substack: "substack",
    target: "target",
    technographics: "company-enrichment",
    telegram: "telegram",
    temu: "temu",
    threads: "threads",
    tiktok: "tiktok",
    tiktok_shop: "tiktok-shop",
    tripadvisor: "maps",
    trustpilot: "company-reviews",
    truthsocial: "truthsocial",
    twitch: "twitch",
    twitter: "twitter",
    unsplash: "image-search",
    upwork: "jobs",
    vrbo: "hotels",
    walmart: "walmart",
    web: "web-extraction",
    wechat: "wechat",
    weibo: "weibo",
    workday: "jobs",
    yahoo_finance: "equities",
    yandex: "image-search",
    yelp: "maps",
    youtube: "youtube",
    zhihu: "zhihu",
    zillow: "real-estate",
};

/** SKUs whose catalog description says a miss is free, with what a hit is
 *  called. Their flat price is metered per hit, so a miss settles at 0
 *  instead of falling back to the list price. */
const BILLED_ON_HIT: Record<string, string> = {
    "contact_enrichment.aviato": "email found",
    "contact_enrichment.crustdata_v3": "person found",
    "person_enrichment.bettercontact": "contact matched",
    "pinterest.pin": "pin found",
    "property_records.enformion": "property found",
    "youtube.channel_contact": "email found",
};

/** Prepended to the catalog description and repeated as a note. These
 *  are AnyAPI's own sources, not the retailer's official API. */
const UNOFFICIAL_NOTE: Record<string, string> = {
    "asos.search":
        "Unofficial third-party data from AnyAPI, not an official ASOS API. " +
        "ASOS's terms may prohibit scraping, and results can stop when " +
        "AnyAPI's sources change.",
    "mercari.search":
        "Unofficial third-party data from AnyAPI, not an official Mercari " +
        "API. Mercari's terms may prohibit scraping, and results can stop " +
        "when AnyAPI's sources change.",
    "samsclub.search":
        "Unofficial third-party data from AnyAPI, not an official Sam's " +
        "Club API. Sam's Club's terms may prohibit scraping, and results " +
        "can stop when AnyAPI's sources change.",
};

const EXTRA_NOTES: Record<string, string[]> = {
    "youtube.channel_contact": [
        "A lookup still running after about ten minutes settles at its " +
        "price and returns `collectUrl`, a link that needs no API key: " +
        "read it every 5 seconds or slower until `status` is `succeeded` " +
        "(up to 48 hours). That charge stands even if no email turns up.",
    ],
    "youtube.video_download": [
        "`max_cost_usd` is required: it is the most this download may " +
        "cost, and AnyAPI refuses the call at no charge when the video's " +
        "maximum (its length times the rate for `quality`) is above it.",
    ],
};

interface Node {
    type?: string | string[];
    enum?: unknown[];
    items?: Node;
    properties?: Record<string, Node>;
    required?: string[];
    additionalProperties?: boolean | Node;
    anyOf?: Node[];
    oneOf?: Node[];
    if?: Node;
    then?: Node;
    minProperties?: number;
    description?: string;
    default?: unknown;
    deprecated?: boolean;
    minimum?: number;
    maximum?: number;
    minLength?: number;
    maxLength?: number;
    minItems?: number;
    maxItems?: number;
    pattern?: string;
    format?: string;
}
interface Addon {
    id: string;
    label: string;
    field: string;
    usd: number;
}
interface Offer {
    model: "flat" | "linear";
    unit: string;
    baseUsd?: number;
    perUnitUsd?: number;
    maxUsd: number;
    addons?: Addon[];
    filePrice?: { baseUsd: number; perGbUsd: number };
}
interface CatalogApi {
    slug: string;
    name: string;
    description: string;
    execution: { mode: "sync" | "durable" };
    pricing: { from: Offer };
    lanes: { pricing: Offer; health?: { latencyP50Ms?: number } }[];
}
interface Operation {
    description: string;
    requestBody: { content: { "application/json": { schema: Node } } };
    responses: Record<
        string,
        { content?: { "application/json"?: { schema: Node } } }
    >;
}

async function json(url: string) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return await res.json();
}

const [spec, { apis }] = await Promise.all([
    json(`${ORIGIN}/openapi.json`) as Promise<
        { paths: Record<string, { post: Operation }> }
    >,
    json(`${ORIGIN}/catalog`) as Promise<{ apis: CatalogApi[] }>,
]);
const operation = (sku: string) => spec.paths[`/v1/run/${sku}`].post;
const bodyOf = (sku: string) =>
    operation(sku).requestBody.content["application/json"].schema;

const q = (s: string) => JSON.stringify(s);
const key = (k: string) => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k);
const clean = (s: string) => s.replace(/\s+/g, " ").trim();

function describe(node: Node): string {
    const parts = [
        node.description ? clean(node.description) : "",
        node.default !== undefined
            ? `Default \`${JSON.stringify(node.default)}\`.`
            : "",
    ].filter(Boolean);
    return parts.length ? `.describe(${q(parts.join(" "))})` : "";
}

/** The vendor's patterns are RE2; JavaScript has no leading `(?i)`, so that
 *  flag is spelled out letter by letter. Anything else JavaScript cannot
 *  compile stops the script. */
function pattern(re2: string): string {
    let source = re2;
    if (re2.startsWith("(?i)")) {
        source = re2.slice(4);
        if (/\[[^\]]*[a-z]/i.test(source)) {
            throw new Error(`cannot translate ${re2}`);
        }
        source = source.replace(
            /\\.|[a-z]/gi,
            (m) => m.length > 1 ? m : `[${m.toLowerCase()}${m.toUpperCase()}]`,
        );
    }
    new RegExp(source, "u");
    return source;
}

const FORMATS: Record<string, string> = {
    uri: "z.url()",
    email: "z.email()",
    date: "z.iso.date()",
};

function scalar(type: string, node: Node): string {
    switch (type) {
        case "string": {
            let z = FORMATS[node.format ?? ""] ?? "z.string()";
            if (node.minLength !== undefined) z += `.min(${node.minLength})`;
            if (node.maxLength !== undefined) z += `.max(${node.maxLength})`;
            if (node.pattern) {
                z += `.regex(new RegExp(${q(pattern(node.pattern))}))`;
            }
            return z;
        }
        case "integer":
        case "number": {
            let z = type === "integer" ? "z.number().int()" : "z.number()";
            if (node.minimum !== undefined) z += `.min(${node.minimum})`;
            if (node.maximum !== undefined) z += `.max(${node.maximum})`;
            return z;
        }
        case "boolean":
            return "z.boolean()";
        default:
            throw new Error(`unsupported type ${type}`);
    }
}

function zod(node: Node, depth: number): string {
    if (depth > MAX_DEPTH) return "z.any()";
    const alts = node.oneOf ?? node.anyOf;
    if (alts && !node.type) {
        return `z.union([${alts.map((a) => zod(a, depth)).join(", ")}])`;
    }
    if (node.enum?.length) {
        return node.enum.every((v) => typeof v === "string")
            ? `z.enum(${JSON.stringify(node.enum)})`
            : `z.literal(${JSON.stringify(node.enum)})`;
    }
    if (Array.isArray(node.type)) {
        const types = node.type.filter((t) => t !== "null");
        const inner = types.length === 1
            ? zod({ ...node, type: types[0] }, depth)
            : `z.union([${
                types.map((t) => zod({ ...node, type: t }, depth)).join(", ")
            }])`;
        return types.length < node.type.length ? `${inner}.nullable()` : inner;
    }
    switch (node.type) {
        case "array": {
            let z = `z.array(${zod(node.items ?? {}, depth + 1)})`;
            if (node.minItems !== undefined) z += `.min(${node.minItems})`;
            if (node.maxItems !== undefined) z += `.max(${node.maxItems})`;
            return z;
        }
        case "object":
            if (node.properties) return object(node, depth + 1);
            return `z.record(z.string(), ${
                typeof node.additionalProperties === "object"
                    ? zod(node.additionalProperties, depth + 1)
                    : "z.any()"
            })`;
        case undefined:
            return "z.any()";
        default:
            return scalar(node.type, node);
    }
}

const field = (node: Node, depth: number, required: boolean) =>
    `${zod(node, depth)}${describe(node)}${required ? "" : ".optional()"}`;

function object(
    node: Node,
    depth: number,
    render = (k: string, v: Node, required: boolean) =>
        field(v, depth, required),
): string {
    const required = new Set(node.required ?? []);
    const fields = Object.entries(node.properties ?? {})
        .filter(([, v]) => !v.deprecated)
        .map(([k, v]) => `${key(k)}: ${render(k, v, required.has(k))},`);
    const ctor = node.additionalProperties === false
        ? "z.strictObject"
        : "z.looseObject";
    return `${ctor}({${fields.join("\n")}})`;
}

/** Routing and paging controls almost every SKU repeats word for word.
 *  Their commonest form lives in schema/shared.ts; a SKU whose own wording
 *  or constraints differ keeps its field inline. */
const SHARED_FIELDS = [
    "allowFallbacks",
    "ignoreSources",
    "pages",
    "preferLatencyUnderMs",
    "preferQuality",
    "source",
];
const shared = new Map(SHARED_FIELDS.map((name) => {
    const seen = new Map<string, number>();
    for (const { slug } of apis) {
        const node = bodyOf(slug).properties?.[name];
        if (!node) continue;
        const text = JSON.stringify(node);
        seen.set(text, (seen.get(text) ?? 0) + 1);
    }
    const [[commonest]] = [...seen].sort((a, b) => b[1] - a[1]);
    return [name, commonest];
}));
const isShared = (name: string, node: Node, required: boolean) =>
    !required && shared.get(name) === JSON.stringify(node);

const usd = (n: number) => Number(n.toFixed(8)).toString();
const consumes = (amount: number) =>
    `consumes: { credit: "default", amount: ${usd(amount)} }`;

/** Where a transcript SKU reports the audio length its minutes bill on. */
function durationPath(sku: string): string {
    const out = operation(sku).responses["200"].content?.["application/json"]
        ?.schema.properties?.output;
    const data = (out?.anyOf?.[0] ?? out)?.properties?.data?.oneOf?.find((
        n,
    ) => n.type === "object");
    if (data?.properties?.durationSeconds) {
        return "$.output.data.durationSeconds";
    }
    if (data?.properties?.items?.items?.properties?.durationSeconds) {
        return "$.output.data.items[0].durationSeconds";
    }
    throw new Error(`${sku}: billed per audio minute, no durationSeconds`);
}

/** Every opt-in extra any lane sells, priced over the default offer: asking
 *  for one moves the call to the cheapest lane that sells it. An extra with
 *  no input field depends on the answer, so only `costUsd` can settle it. */
function addonsOf(api: CatalogApi, base: number): Addon[] {
    const found = new Map<string, Addon>();
    for (const { pricing } of api.lanes) {
        for (const addon of pricing.addons ?? []) {
            if (!addon.field) continue;
            const lane = pricing.model === "flat"
                ? pricing.maxUsd
                : pricing.baseUsd ?? 0;
            const extra = lane + addon.usd - base;
            const known = found.get(addon.id);
            if (!known || extra < known.usd) {
                found.set(addon.id, { ...addon, usd: extra });
            }
        }
    }
    return [...found.values()];
}

interface Line {
    id: string;
    unit?: "RESULT" | "MINUTE" | "PAGE";
    amount: number;
    label: string;
    description?: string;
    estimate?: string;
    evidence?: string;
}

const COST = `utils.json.optionalNum(data.output, "$.costUsd")`;
const ITEMS = `(utils.json.optionalNum(data.output, "$.items") ?? 0)`;

/** The rate card's lines, with the quantity code of each metered one. */
function linesOf(api: CatalogApi, body: Node): Line[] {
    const sku = api.slug;
    const offer = api.pricing.from;
    if (offer.filePrice) {
        const { baseUsd, perGbUsd } = offer.filePrice;
        // The engine rounds a count up to a whole unit, so the unit is the
        // $0.00001 step AnyAPI rounds its own total up to, not the GB.
        const step = 0.00001;
        const perGb = Math.round(perGbUsd / step);
        return [
            { id: "call", amount: baseUsd, label: "base fee" },
            {
                id: "file_size",
                unit: "RESULT",
                amount: step,
                label: "video file size",
                description: `${usd(perGbUsd)} US dollars per GB of the ` +
                    `finished file, counted in steps of 1/${perGb} GB`,
                estimate:
                    `Math.max(0, Math.round((Number(data.input.queryParams.max_cost_usd) - ${
                        usd(baseUsd)
                    }) / ${usd(step)}))`,
                evidence:
                    `Math.ceil((utils.json.optionalNum(data.output, "$.output.data.fileSizeBytes") ?? 0) * ${perGb} / 1e9)`,
            },
        ];
    }

    const base = offer.model === "flat" ? offer.maxUsd : offer.baseUsd ?? 0;
    const per = offer.model === "linear" ? offer.perUnitUsd ?? 0 : 0;
    const hit = BILLED_ON_HIT[sku];
    const paged = body.properties?.pages !== undefined;
    const pages = "(data.input.body.pages ?? 1)";
    const addons = addonsOf(api, base);
    const lines: Line[] = [];

    if (hit) {
        lines.push({
            id: "hits",
            unit: "RESULT",
            amount: base,
            label: hit,
            estimate: "1",
            evidence: `${COST} === 0 ? 0 : 1`,
        });
    } else if (base > 0 && paged) {
        lines.push({
            id: "pages",
            unit: "PAGE",
            amount: base,
            label: "pages",
            estimate: pages.slice(1, -1),
            evidence: `${COST} === 0 ? 0 : ${pages}`,
        });
    } else if (base > 0) {
        lines.push({
            id: "call",
            amount: base,
            label: per > 0 || addons.length ? "base fee" : "request",
        });
    }

    if (per > 0) {
        const cap = Math.ceil(Number(((offer.maxUsd - base) / per).toFixed(6)));
        const times = paged ? ` * ${pages}` : "";
        const inputs = Object.entries(body.properties ?? {}).find(([k, v]) =>
            v.type === "array" && v.maxItems === cap &&
            body.required?.includes(k)
        )?.[0];
        const knob = limitKnob(body);
        const upTo = (n: string) => `Math.min(${n}, ${cap})`;
        const submitted = inputs &&
            upTo(`data.input.body.${inputs}.length`);
        switch (offer.unit) {
            case "audio minute":
                lines.push({
                    id: "minutes",
                    unit: "MINUTE",
                    amount: per,
                    label: "audio minutes",
                    estimate: `${cap}`,
                    evidence: upTo(
                        `Math.ceil((utils.json.optionalNum(data.output, ${
                            q(durationPath(sku))
                        }) ?? 0) / 60)`,
                    ),
                });
                break;
            case "asin":
            case "keyword":
                // Priced on what is submitted, not on what comes back.
                if (!submitted) throw new Error(`${sku}: no list to count`);
                lines.push({
                    id: `${offer.unit}s`,
                    unit: "RESULT",
                    amount: per,
                    label: offer.unit === "asin" ? "ASINs" : "keywords",
                    estimate: submitted,
                    evidence: submitted,
                });
                break;
            case "result":
            case "creator":
            case "profile":
                lines.push({
                    id: `${offer.unit}s`,
                    unit: "RESULT",
                    amount: per,
                    label: `${offer.unit}s`,
                    estimate: (submitted ?? (knob
                        ? upTo(
                            typeof knob.node.default === "number"
                                ? `data.input.body.${knob.name}`
                                : `data.input.body.${knob.name} ?? ${cap}`,
                        )
                        : `${cap}`)) + times,
                    evidence: `Math.min(${ITEMS}, ${cap}${times})`,
                });
                break;
            default:
                throw new Error(`${sku}: unknown unit ${offer.unit}`);
        }
    }

    for (const addon of addons) {
        const charged = hit ? `${COST} !== 0 && ` : "";
        lines.push({
            id: addon.id,
            unit: "RESULT",
            amount: addon.usd,
            label: addon.label,
            estimate: `data.input.body.${addon.field} ? 1 : 0`,
            evidence: `${charged}data.input.body.${addon.field} ? 1 : 0`,
        });
    }
    return lines;
}

/** The input that caps how many results one page may bill for. */
function limitKnob(body: Node): { name: string; node: Node } | undefined {
    for (const name of ["limit", "size"]) {
        const node = body.properties?.[name];
        if (node && !node.deprecated) return { name, node };
    }
}

function usageSource(lines: Line[]): string {
    const render = (line: Line) =>
        [
            line.unit
                ? `kind: UsageModelKind.PER_UNIT, unit: Unit.${line.unit}`
                : "kind: UsageModelKind.PER_CALL",
            consumes(line.amount),
            `label: ${q(line.label)}`,
            ...(line.description
                ? [`description: ${q(line.description)}`]
                : []),
        ].join(", ");
    const composite = lines.length > 1;
    const model = composite
        ? `{ kind: UsageModelKind.COMPOSITE, components: { ${
            lines.map((line) => `${line.id}: { ${render(line)} }`).join(", ")
        } } }`
        : `{ ${render(lines[0])} }`;
    const metered = lines.filter((line) => line.unit);
    if (!metered.length) return `model: ${model},`;
    const counts = (side: "estimate" | "evidence") =>
        metered.map((line) =>
            `${composite ? line.id : line.unit}: ${line[side]}`
        ).join(", ");
    const evidence = counts("evidence");
    return `model: ${model},
        estimate: ({ data }) => ({ counts: { ${counts("estimate")} } }),
        evidence: ({ data${
        evidence.includes("utils.") ? ", utils" : ""
    } }) => ({ counts: { ${evidence} } }),`;
}

/** Cross-field rules the compiled schema cannot carry become notes. */
function crossFieldNotes(sku: string, body: Node): string[] {
    const notes: string[] = [];
    const alts = body.anyOf ?? body.oneOf;
    if (alts) {
        const names = alts.map((a) => (a.required ?? []).join(" + "));
        notes.push(
            `Send ${body.oneOf ? "exactly" : "at least"} one of: ${
                names.join(", ")
            }.`,
        );
    }
    if (body.minProperties) notes.push("Send at least one filter.");
    if (body.if) {
        if (
            !body.if.required?.includes("includeSubpaths") ||
            body.then?.properties?.url?.pattern !== "^[^?]*$"
        ) throw new Error(`${sku}: unknown if/then rule`);
        notes.push(
            "With `includeSubpaths: true`, `url` must not carry a query string.",
        );
    }
    return notes;
}

/** First sentence, not fooled by the full stop of an abbreviation. */
const firstSentence = (s: string) =>
    /^.+?(?<!\b(?:e\.g|i\.e|vs|etc|U\.S))[.!?](?=\s|$)/.exec(s)?.[0] ?? s;

function endpointSource(api: CatalogApi, body: Node): string {
    const sku = api.slug;
    const category = CATEGORIES[sku] ?? CATEGORIES[sku.split(".")[0]];
    if (!category) throw new Error(`${sku}: add its platform to CATEGORIES`);
    const lines = linesOf(api, body);
    const usage = usageSource(lines);
    const perResult = lines.some((line) =>
        line.estimate?.includes("data.input.body.limit") ||
        line.estimate?.includes("data.input.body.size")
    );
    const knob = limitKnob(body);
    const bodyBinding = perResult && typeof knob?.node.default === "number"
        ? `zBody.extend({ ${knob.name}: zBody.shape.${knob.name}.unwrap().default(${knob.node.default}) })`
        : "zBody";
    const queryBinding = api.pricing.from.filePrice
        ? "zQuery.required({ max_cost_usd: true })"
        : "zQuery";
    const durable = api.execution.mode === "durable";
    const p50 = Math.max(
        ...api.lanes.map((lane) => lane.health?.latencyP50Ms ?? 0),
    );
    const docsUrl = /\]\((https:\/\/getanyapi\.com\/api\/[^)]+)\)/.exec(
        operation(sku).description,
    )?.[1] ??
        `https://getanyapi.com/api/${sku.replace(".", "/").replace(/_/g, "-")}`;
    const catalogDescription = clean(api.description);
    const warning = UNOFFICIAL_NOTE[sku];
    const summary = firstSentence(catalogDescription);
    const notes = [
        ...crossFieldNotes(sku, body),
        ...(EXTRA_NOTES[sku] ?? []),
        ...(warning ? [warning] : []),
    ];
    return [
        `// GENERATED from ${ORIGIN}/openapi.json and ${ORIGIN}/catalog (pricing).`,
        `import { defineEndpoint, ${
            usage.includes("Unit.") ? "Unit, " : ""
        }UsageModelKind } from "@shared/core";`,
        ...(durable
            ? [`import { durablePoll, durableStart } from "../../../schema/durable.ts";`]
            : []),
        `import { zQuery } from "../../../schema/query.ts";`,
        `import { zBody } from "./schema/inputs.ts";`,
        "",
        "export default defineEndpoint({",
        "meta: {",
        `displayName: ${q(`AnyAPI ${api.name}`)},`,
        `summary: ${
            q(summary.length > 200 ? summary.slice(0, 197) + "..." : summary)
        },`,
        `description: ${
            q(warning ? `${warning} ${catalogDescription}` : catalogDescription)
        },`,
        `docsUrl: ${q(docsUrl)},`,
        `categories: [${q(category)}],`,
        ...(notes.length ? [`notes: ${JSON.stringify(notes)},`] : []),
        "},",
        `endpoint: ${q(`/${sku}`)},`,
        `request: { method: "POST", path: ${q(`/v1/run/${sku}`)} },`,
        `input: { schema: { body: ${bodyBinding}, queryParams: ${queryBinding} } },`,
        ...(durable
            ? [
                "timeouts: { runMs: 1_800_000, pollMs: 5_000 },",
                "lifecycle: { start: durableStart, poll: durablePoll },",
            ]
            // A median call this slow would often outlive the provider default.
            : p50 * 3 > DEFAULT_TIMEOUT_MS
            ? ["timeouts: { requestMs: 300_000, runMs: 300_000 },"]
            : []),
        `usage: { ${usage} },`,
        "});",
        "",
    ].join("\n");
}

const INPUT_HEADER =
    `// GENERATED by \`deno task anyapi:scaffold\` from ${ORIGIN}/openapi.json.\n`;

const written = new Set<string>();
await Deno.writeTextFile(
    SHARED_FILE,
    `${INPUT_HEADER}import { z } from "zod";\n\n` +
        "/** Routing and paging controls most SKUs share word for word. */\n" +
        `export const shared = {${
            [...shared].map(([name, node]) =>
                `${name}: ${field(JSON.parse(node), 1, false)},`
            ).join("\n")
        }};\n`,
);
for (const api of apis) {
    const sku = api.slug;
    const body = bodyOf(sku);
    const dir = join(
        OUT,
        sku.split(".")[0].replace(/_/g, "-"),
        sku.replace(/[._]/g, "-"),
    );
    await Deno.mkdir(join(dir, "schema"), { recursive: true });
    const schema = object(
        body,
        1,
        (name, node, required) =>
            isShared(name, node, required)
                ? `shared.${name}`
                : field(node, 1, required),
    );
    await Deno.writeTextFile(
        join(dir, "schema", "inputs.ts"),
        `${INPUT_HEADER}import { z } from "zod";\n` +
            `import { shared } from "../../../../schema/shared.ts";\n\n` +
            `/** POST /v1/run/${sku} body. */\n` +
            `export const zBody = ${schema};\n`,
    );
    await Deno.writeTextFile(
        join(dir, "endpoint.ts"),
        endpointSource(api, body),
    );
    written.add(dir);
}

const fmt = await new Deno.Command("deno", {
    args: ["fmt", "--quiet", OUT, SHARED_FILE],
}).output();
if (!fmt.success) throw new Error(new TextDecoder().decode(fmt.stderr));
console.log(`${written.size} endpoints written`);
// Dropping a published id is a decision, so a retired SKU is only reported.
for await (const platform of Deno.readDir(OUT)) {
    for await (const { name } of Deno.readDir(join(OUT, platform.name))) {
        const dir = join(OUT, platform.name, name);
        if (!written.has(dir)) console.log(`  retired by AnyAPI: ${dir}`);
    }
}
