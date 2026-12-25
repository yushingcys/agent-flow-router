/**
 * deno task everyinfra:scaffold [--fetch]
 *
 * Generate every EveryInfra endpoint folder from the committed snapshot
 * `connectors/everyinfra/spec.json`. Offline and deterministic: the same
 * snapshot always writes byte-identical files, and the endpoints/ tree is
 * replaced whole, so a capability the vendor withdrew disappears with it.
 *
 * `--fetch` first refreshes the snapshot from the vendor's two public, keyless
 * documents, joined per capability:
 *   - https://api.everyinfra.com/openapi.json: route, summary, input schema
 *   - https://api.everyinfra.com/api/v1/social/catalog: price and billing rule
 */
import { ensureDir } from "@std/fs";
import { dirname, fromFileUrl, join } from "@std/path";

const API = "https://api.everyinfra.com";
const ROUTE = "/api/v1/social/";
const CONNECTOR = fromFileUrl(
    new URL("../connectors/everyinfra/", import.meta.url),
);

interface Param {
    type: "string" | "integer" | "number" | "boolean" | "array" | "object";
    description?: string;
    enum?: string[];
    format?: string;
}

export interface Capability {
    platform: string;
    action: string;
    title: string;
    /** The vendor's one-line summary of what a call returns. */
    lead: string;
    note?: string;
    /** Returned field names, kept only where there is no note to read. */
    fields?: string[];
    docsUrl: string;
    category: string;
    list: boolean;
    async: boolean;
    /** Price of one charged unit, in EveryInfra credits. */
    credits: number;
    rowsPerUnit?: number;
    /** `{param: {value: rows}}`: a param value that changes rowsPerUnit. */
    rowsPerUnitWhen?: Record<string, Record<string, number>>;
    defaultLimit?: number;
    maxLimit?: number;
    pageSize?: number;
    /** The array param charged per element, and one multiplying it. */
    billedBy?: string;
    billedTimes?: string;
    required: string[];
    params: Record<string, Param>;
}

export interface Spec {
    fetched: string;
    capabilities: Capability[];
}

/** Platforms with a leaf of their own in connectors/categories.ts. */
const PLATFORM_LEAVES: Record<string, string[]> = {
    academic_data: ["academic-search"],
    ai_answers: ["ai-search", "geo"],
    ai_models: ["model-benchmarks"],
    alibaba1688: ["1688"],
    alibaba_intl: ["alibaba-com"],
    aliexpress: ["aliexpress"],
    amazon: ["amazon"],
    app_store: ["app-stores"],
    arxiv: ["academic-search"],
    bilibili: ["bilibili"],
    bing: ["web-search"],
    capterra: ["software-reviews"],
    chatgpt: ["ai-search", "geo"],
    clutch: ["company-reviews"],
    copilot: ["ai-search", "geo"],
    crexi: ["real-estate"],
    crypto_market: ["token-prices"],
    crypto_news: ["news-search"],
    douyin: ["douyin"],
    duckduckgo: ["web-search"],
    ebay: ["ebay"],
    economic_data: ["financial-data"],
    etsy: ["etsy"],
    eventbrite: ["events"],
    facebook: ["facebook"],
    g2: ["software-reviews"],
    gemini: ["ai-search", "geo"],
    github: ["github"],
    glassdoor: ["jobs", "company-reviews"],
    google_ads_transparency: ["ads"],
    google_ai_mode: ["ai-search", "geo"],
    google_ai_overview: ["ai-search", "geo"],
    google_news: ["news-search"],
    google_play: ["app-stores"],
    google_shopping: ["google-shopping"],
    guba: ["equities"],
    hackernews: ["hackernews"],
    huggingface: ["developer-tools"],
    instagram: ["instagram"],
    kalshi: ["prediction-markets"],
    kuaishou: ["kuaishou"],
    linkedin: ["linkedin"],
    mcp_registry: ["developer-tools"],
    natural_hazards: ["weather"],
    naver: ["web-search"],
    package_registry: ["developer-tools"],
    perplexity: ["ai-search", "geo"],
    pinterest: ["pinterest"],
    polymarket: ["prediction-markets"],
    realtor: ["real-estate"],
    reddit: ["reddit"],
    shopee: ["shopee"],
    similarweb: ["web-traffic"],
    snapchat: ["snapchat"],
    stackoverflow: ["developer-tools"],
    steam: ["app-stores"],
    substack: ["substack"],
    taptap: ["app-stores"],
    telegram: ["telegram"],
    temu: ["temu"],
    threads: ["threads"],
    tiktok: ["tiktok"],
    toutiao: ["toutiao"],
    trustpilot: ["company-reviews"],
    truth_social: ["truthsocial"],
    twitter: ["twitter"],
    vehicle_data: ["reference-data"],
    vulnerabilities: ["developer-tools"],
    walmart: ["walmart"],
    web: ["web-search"],
    web_reader: ["web-extraction"],
    wechat_channels: ["wechat"],
    wechat_oa: ["wechat"],
    weibo: ["weibo"],
    xiaohongshu: ["xiaohongshu"],
    yahoo_finance: ["equities"],
    yandex: ["web-search"],
    youtube: ["youtube"],
    zhihu: ["zhihu"],
    zillow: ["real-estate"],
};

/** Every other platform takes the leaf of its vendor category. */
const CATEGORY_LEAVES: Record<string, string[]> = {
    ai_seo: ["seo"],
    business: ["government-data"],
    ecommerce: ["marketplaces"],
    finance: ["financial-data"],
    jobs: ["jobs"],
    knowledge: ["reference-data"],
    lead_gen: ["company-enrichment"],
    maps: ["maps"],
    social: ["social-media"],
    travel: ["hotels"],
    video: ["entertainment"],
};

const quote = (value: unknown) => JSON.stringify(value);
const times = (count: string, by: number) =>
    by === 1 ? count : `${count} * ${by}`;

function zodOf(param: Param, name: string, required: boolean): string {
    const values = param.enum && `z.enum(${quote(param.enum)})`;
    let expr: string;
    switch (param.type) {
        case "string":
            // `format: uri` is not enforced: the vendor's own examples send
            // bare ids and user names in params it marks as uri.
            expr = values ??
                (param.format === "date"
                    ? "z.iso.date()"
                    : required
                    ? "z.string().min(1)"
                    : "z.string()");
            break;
        case "integer":
            expr = name === "limit" || name === "page"
                ? "z.number().int().min(1)"
                : "z.number().int()";
            break;
        case "number":
            expr = "z.number()";
            break;
        case "boolean":
            expr = "z.boolean()";
            break;
        case "array":
            // The spec leaves items untyped; every documented example is a
            // list of strings.
            expr = `z.array(${values ?? "z.string()"})${
                required ? ".min(1)" : ""
            }`;
            break;
        case "object":
            expr = "z.record(z.string(), z.any())";
            break;
        default:
            throw new Error(`${name}: unmapped type ${quote(param)}`);
    }
    if (param.description) {
        expr += `.describe(${quote(param.description)})`;
    }
    return required ? expr : `${expr}.optional()`;
}

interface Billing {
    model: string;
    estimate: string;
    /** Set only where the provider's one-line evidence cannot serve. */
    evidence?: string;
    limit?: { max: number; default?: number; describe: string };
}

const consumes = (amount: number) =>
    `consumes: { credit: "default", amount: ${amount} }`;

/** Charged units on the receipt, for docs with two metered lines. */
const RECEIPT_UNITS = `
    const billed = utils.json.optionalGet(data.output, "$.billing.units");
    const units =
        utils.json.optionalGet(data.output, "$.billing.charged") === false
            ? 0
            : typeof billed === "number"
            ? billed
            : 1;`;

/** Transcripts: the row, plus one optional extra step on its text. */
function transcriptBilling(cap: Capability): Billing {
    const prices =
        `${cap.params.preset.description} ${cap.params.extract?.description}`
            .match(/extra \$[\d.]+/g)?.join();
    if (prices !== "extra $0.002,extra $0.004,extra $0.004") {
        throw new Error(`${cap.platform}/${cap.action}: add-on price moved`);
    }
    return {
        model: `{
            kind: UsageModelKind.COMPOSITE,
            components: {
                transcript: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "transcript",
                    ${consumes(cap.credits)},
                },
                postprocess: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "transcript add-on",
                    description: "charged only when the step succeeds: one " +
                        "unit for the summary, quotes or selling_points " +
                        "preset, two for chapters or extract",
                    ${consumes(144)},
                },
            },
        }`,
        estimate: `({ data }) => {
            const { preset, extract } = data.input.body;
            return {
                counts: {
                    transcript: 1,
                    postprocess: extract !== undefined || preset === "chapters"
                        ? 2
                        : preset !== undefined
                        ? 1
                        : 0,
                },
            };
        }`,
        evidence: `({ data, utils }) => {
            const { preset, extract } = data.input.body;${RECEIPT_UNITS}
            const done = units > 0 && utils.json.optionalGet(
                data.output,
                "$.results.postprocess.status",
            ) === "done";
            return {
                counts: {
                    transcript: units,
                    postprocess: !done
                        ? 0
                        : extract !== undefined || preset === "chapters"
                        ? 2
                        : 1,
                },
            };
        }`,
    };
}

/** The documented `limit` of an action, which the vendor's schema leaves out
 *  although its pricing guide, price catalog and own examples use it. */
function limitOf(cap: Capability): Billing["limit"] {
    const { rowsPerUnit: every, maxLimit: max, defaultLimit } = cap;
    if (!max || max === 1) return undefined;
    const range = `Rows to ask for, 1 to ${max}`;
    if (!every || max <= every) {
        return {
            max,
            describe: `${range}; ${defaultLimit} when left out. ` +
                `It does not change the price.`,
        };
    }
    return {
        max,
        default: defaultLimit,
        describe: every === 1
            ? `${range}. Each row is charged.`
            : `${range}. Every started block of ${every} rows is one charge.`,
    };
}

function billingOf(cap: Capability): Billing {
    const id = `${cap.platform}/${cap.action}`;
    const { rowsPerUnit: every } = cap;
    if (cap.billedBy && every) throw new Error(`${id}: two billing rules`);
    if (cap.params.preset) return transcriptBilling(cap);
    const limit = limitOf(cap);
    if (cap.billedBy) {
        // An absent optional array means the single-target form of the call.
        const size = (name: string) =>
            cap.required.includes(name)
                ? `data.input.body.${name}.length`
                : `(data.input.body.${name}?.length ?? 1)`;
        const count = [cap.billedBy, cap.billedTimes].filter((n) =>
            n !== undefined
        ).map(size).join(" * ");
        return {
            limit,
            model: `{
                kind: UsageModelKind.PER_UNIT,
                unit: Unit.RESULT,
                label: ${quote(cap.billedBy)},
                ${consumes(cap.credits)},
            }`,
            estimate: `({ data }) => ({ counts: { RESULT: ${count} } })`,
        };
    }
    if (!every) {
        const unit = cap.list ? "PAGE" : "RESULT";
        return {
            limit,
            model: `{
                kind: UsageModelKind.PER_UNIT,
                unit: Unit.${unit},
                ${consumes(cap.credits)},
            }`,
            estimate: `() => ({ counts: { ${unit}: 1 } })`,
        };
    }
    const line = (rows: number) =>
        `kind: UsageModelKind.PER_UNIT,
         unit: Unit.RESULT,
         ${rows === 1 ? "" : `every: ${rows},`}
         ${consumes(cap.credits)},`;
    // Without a priced `limit` the action always asks for its one default.
    const asked = limit?.default
        ? "data.input.body.limit"
        : cap.defaultLimit ?? cap.pageSize;
    if (!asked) throw new Error(`${id}: rows without a default`);
    if (cap.rowsPerUnitWhen) {
        const [[param, values], ...more] = Object.entries(cap.rowsPerUnitWhen);
        const [[value, own], ...others] = Object.entries(values);
        if (more.length || others.length) {
            throw new Error(`${id}: unmodelled rows_per_unit_when`);
        }
        const when = `data.input.body.${param} === ${quote(value)}`;
        return {
            limit,
            model: `{
                kind: UsageModelKind.COMPOSITE,
                components: {
                    rows: { ${line(every)} label: "results" },
                    ${value}_rows: { ${line(own)} label: "${value} results" },
                },
            }`,
            estimate: `({ data }) => ({
                counts: ${when}
                    ? { ${value}_rows: ${asked} }
                    : { rows: ${asked} },
            })`,
            evidence: `({ data, utils }) => {${RECEIPT_UNITS}
                return {
                    counts: ${when}
                        ? { ${value}_rows: ${times("units", own)} }
                        : { rows: ${times("units", every)} },
                };
            }`,
        };
    }
    // Asking for page N directly is charged as pages 1 to N.
    const direct = /directly bills N pages/.test(
        cap.params.page?.description ?? "",
    );
    const rows = direct
        ? `Math.ceil(${asked} / ${every}) * ${every} *
            (data.input.body.page ?? 1)`
        : asked;
    return {
        limit,
        model: `{ ${line(every)} }`,
        estimate: `(${limit?.default ? "{ data }" : ""}) => ({
            counts: { RESULT: ${rows} },
        })`,
    };
}

/** Our run submits the job once and waits for it, so the vendor's advice on
 *  polling and resubmitting is not the caller's to follow. */
const withoutJobAdvice = (note: string) =>
    note.replace(
        /Asynchronous only: the call returns a job_id at once, then poll GET \/api\/v1\/jobs\/\{job_id\}; answers/,
        "Answers",
    ).replace(/ Resubmitting the same params .*$/s, "");

/** The unformatted files of one endpoint, keyed by path under endpoints/. */
export function render(cap: Capability): Record<string, string> {
    const platform = cap.platform.replaceAll("_", "-");
    const dir = `${platform}/${platform}-${cap.action.replaceAll("_", "-")}`;
    const route = `/${cap.platform}/${cap.action}`;
    const categories = PLATFORM_LEAVES[cap.platform] ??
        CATEGORY_LEAVES[cap.category];
    if (!categories) throw new Error(`${route}: no leaf for ${cap.category}`);
    const billing = billingOf(cap);
    const { limit } = billing;
    if (limit && cap.params.limit) throw new Error(`${route}: two limits`);
    const params: Record<string, string> = {};
    for (const [name, param] of Object.entries(cap.params)) {
        params[name] = zodOf(param, name, cap.required.includes(name));
    }
    if (limit) {
        params.limit = `z.number().int().min(1).max(${limit.max}).describe(${
            quote(limit.describe)
        }).optional()`;
    }
    const hasBody = Object.keys(params).length > 0;
    const body = limit?.default
        ? `zBody.extend({
            limit: zBody.shape.limit.unwrap().default(${limit.default}),
        })`
        : "zBody";
    const description = cap.note
        ? `${cap.lead} ${withoutJobAdvice(cap.note)}`
        : `${cap.lead} Returns ${cap.fields?.join(", ")}.`;
    const header = "// GENERATED by `deno task everyinfra:scaffold` from " +
        "connectors/everyinfra/spec.json.\n";
    const endpoint = `import {
            defineEndpoint, Unit, UsageModelKind,
        } from "@shared/core";
        ${
        cap.async ? 'import { jobLifecycle } from "../../../lifecycle.ts";' : ""
    }
        ${hasBody ? 'import { zBody } from "./schema/inputs.ts";' : ""}

        export default defineEndpoint({
            meta: {
                displayName: ${quote(`EveryInfra ${cap.title}`)},
                summary: ${quote(cap.lead)},
                description: ${quote(description)},
                docsUrl: ${quote(cap.docsUrl)},
                categories: ${quote(categories)},
            },
            request: { method: "POST", path: ${quote(route)} },
            input: { schema: {${hasBody ? ` body: ${body} ` : ""}} },
            ${
        cap.async
            ? `timeouts: { runMs: 1_800_000, pollMs: 5_000 },
            lifecycle: jobLifecycle,`
            : ""
    }
            usage: {
                model: ${billing.model},
                estimate: ${billing.estimate},
                ${billing.evidence ? `evidence: ${billing.evidence},` : ""}
            },
        });
        `;
    return {
        [`${dir}/endpoint.ts`]: header +
            endpoint.replace(/^\s*\n/gm, "").replace("export", "\nexport"),
        ...(hasBody
            ? {
                [`${dir}/schema/inputs.ts`]: `${header}import { z } from "zod";

        /** POST ${ROUTE.slice(0, -1)}${route} inputs. */
        export const zBody = z.strictObject({
            ${
                    Object.entries(params).map(([name, expr]) =>
                        `${name}: ${expr},`
                    ).join("\n")
                }
        });
        `,
            }
            : {}),
    };
}

/** Write the endpoint tree for `capabilities` into `dir`, formatted. */
export async function generate(
    capabilities: Capability[],
    dir: string,
): Promise<number> {
    const files = Object.assign({}, ...capabilities.map(render));
    for (const path of Object.keys(files)) {
        await ensureDir(dirname(join(dir, path)));
        await Deno.writeTextFile(join(dir, path), files[path]);
    }
    const config = fromFileUrl(new URL("../deno.json", import.meta.url));
    const fmt = await new Deno.Command("deno", {
        args: ["fmt", "--quiet", "--config", config, dir],
    }).output();
    if (!fmt.success) throw new Error(new TextDecoder().decode(fmt.stderr));
    return Object.keys(files).length;
}

const plain = (text: string) => text.replaceAll("\u2014", "-").trim();

/** Join the two vendor documents into the snapshot the generator reads. */
// deno-lint-ignore no-explicit-any
export function trim(openapi: any, catalog: any, fetched: string): Spec {
    // deno-lint-ignore no-explicit-any
    const capabilities = catalog.capabilities.map((cap: any): Capability => {
        const id = `${cap.platform}/${cap.action}`;
        const op = openapi.paths[ROUTE + id]?.post;
        if (!op) throw new Error(`${id}: in the catalog, not in the spec`);
        if (cap.price_per) {
            throw new Error(`${id}: priced per ${cap.price_per}`);
        }
        // "`a.b` (label). <lead>; USD 1.39/1K." then price and billing prose
        const lead = op.description.split("\n\n")[0].match(
            /^`[^`]+` \(.*?\)(?: \(async\))?\. (.*?)(?:; USD [\d.,]+\/1K)?\.$/s,
        )?.[1];
        if (!lead) throw new Error(`${id}: unreadable description`);
        const schema = op.requestBody.content["application/json"].schema;
        const params: Record<string, Param> = {};
        for (const name of Object.keys(schema.properties).sort()) {
            const { type, description, enum: values, format } =
                schema.properties[name];
            params[name] = {
                type,
                ...(description ? { description: plain(description) } : {}),
                ...(values ? { enum: values } : {}),
                ...(format ? { format } : {}),
            };
        }
        return {
            platform: cap.platform,
            action: cap.action,
            title: plain(op.summary),
            lead: `${plain(lead)}.`,
            ...(cap.field_note
                ? { note: plain(cap.field_note) }
                : { fields: cap.response_fields }),
            docsUrl: op.externalDocs.url.split("?")[0],
            category: cap.category,
            list: cap.returns_list,
            async: cap.mode === "async",
            credits: cap.cost_credits,
            rowsPerUnit: cap.rows_per_unit,
            rowsPerUnitWhen: cap.rows_per_unit_when,
            defaultLimit: cap.default_limit,
            maxLimit: cap.max_limit,
            pageSize: cap.page_size,
            billedBy: cap.billed_by,
            billedTimes: cap.billed_times,
            required: [...schema.required ?? []].sort(),
            params,
        };
    });
    const key = (c: Capability) => `${c.platform}/${c.action}`;
    capabilities.sort((a: Capability, b: Capability) =>
        key(a) < key(b) ? -1 : 1
    );
    return { fetched, capabilities };
}

if (import.meta.main) {
    const specFile = join(CONNECTOR, "spec.json");
    if (Deno.args.includes("--fetch")) {
        const [openapi, catalog] = await Promise.all(
            ["/openapi.json", `${ROUTE}catalog`].map(async (path) => {
                const response = await fetch(API + path);
                if (!response.ok) {
                    throw new Error(`GET ${path}: ${response.status}`);
                }
                return await response.json();
            }),
        );
        const today = new Date().toISOString().slice(0, 10);
        await Deno.writeTextFile(
            specFile,
            JSON.stringify(trim(openapi, catalog, today), null, 4) + "\n",
        );
    }
    const spec: Spec = JSON.parse(await Deno.readTextFile(specFile));
    const endpoints = join(CONNECTOR, "endpoints");
    await Deno.remove(endpoints, { recursive: true }).catch((error) => {
        if (!(error instanceof Deno.errors.NotFound)) throw error;
    });
    const files = await generate(spec.capabilities, endpoints);
    console.log(`${spec.capabilities.length} endpoints, ${files} files`);
}
