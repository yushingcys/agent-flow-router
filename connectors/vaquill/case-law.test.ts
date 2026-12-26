import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

/**
 * What the case-law endpoints bill when the answer is NOT an ordinary page
 * or record. The ordinary answer of each is a row of the rate table in
 * provider.test.ts; here the same fixtures are bent into the documented
 * free answers, so one synthetic chain serves both.
 */

const FIXTURES = fromFileUrl(new URL("./fixtures/", import.meta.url));
const CASE = "USCASE_1C4EE9310C9D69E89F2E";
const OPINION = "USOP_E4BDE4235B8044C01030";
const JUDGE = "USJDG_A0030F562815D4D21F18";
const DOCKET = "USDKT_B265930582E0349C601B";

/** Every endpoint on `pageUsage`: fixture, the input it answers, and the
 *  published draw per page. */
const PAGES: Record<
    string,
    { fixture: string; input: RunInput; credits: number }
> = {
    "vaquill#us/cases/search": {
        fixture: "cases-search",
        input: {
            body: {
                query: '"qualified immunity" excessive force',
                courtIds: ["US_FED_SCOTUS"],
                limit: 1,
            },
        },
        credits: 2,
    },
    "vaquill#us/cases/list": {
        fixture: "cases-list",
        input: {
            queryParams: {
                courtId: ["US_FED_SCOTUS", "US_FED_CA9"],
                limit: 1,
            },
        },
        credits: 1,
    },
    "vaquill#us/cases/changes": {
        fixture: "cases-changes",
        input: { queryParams: { since: "2026-11-01T00:00:00Z", limit: 1 } },
        credits: 1,
    },
    "vaquill#us/cases/{case_id}/citations": {
        fixture: "case-citations",
        input: {
            pathParams: { case_id: CASE },
            queryParams: { direction: "cited_by", limit: 1 },
        },
        credits: 1,
    },
    "vaquill#us/cases/{case_id}/parentheticals": {
        fixture: "case-parentheticals",
        input: { pathParams: { case_id: CASE }, queryParams: { limit: 1 } },
        credits: 1,
    },
    "vaquill#us/cases/{case_id}/statutes": {
        fixture: "case-statutes",
        input: {
            pathParams: { case_id: CASE },
            queryParams: { resolvedOnly: true, limit: 1 },
        },
        credits: 1,
    },
    "vaquill#us/opinions/{opinion_id}/citations": {
        fixture: "opinion-citations",
        input: {
            pathParams: { opinion_id: OPINION },
            queryParams: { direction: "cites", limit: 1 },
        },
        credits: 1,
    },
    "vaquill#us/dockets/list": {
        fixture: "dockets-list",
        input: {
            queryParams: {
                courtId: "US_FED_SCOTUS",
                terminated: false,
                limit: 1,
            },
        },
        credits: 2,
    },
    "vaquill#us/judges": {
        fixture: "judges-list",
        input: { queryParams: { name: "Sample", limit: 1 } },
        credits: 1,
    },
    "vaquill#us/judges/{judge_id}/disclosures": {
        fixture: "judge-disclosures",
        input: { pathParams: { judge_id: JUDGE }, queryParams: { limit: 1 } },
        credits: 1,
    },
    "vaquill#us/oral-arguments/list": {
        fixture: "oral-arguments-list",
        input: { queryParams: { docketId: DOCKET, limit: 1 } },
        credits: 1,
    },
};

/** Replay a synthetic chain with fields of its answer replaced. */
const replay = async (
    id: string,
    fixture: string,
    input: RunInput,
    patch: Record<string, Json> = {},
    status = 200,
) => {
    const chain = await loadFixture(`${FIXTURES}synthetic-${fixture}-ok.json`);
    const res = chain.calls[0].res;
    res.status = status;
    res.body = status === 200
        ? { ...(res.body as Record<string, Json>), ...patch }
        : patch;
    if (input.body !== undefined) chain.calls[0].req.body = input.body;
    return await runEndpoint({
        unit: await testSealedUnit(id),
        input,
        mode: "replay",
        fixture: chain,
    });
};

const FREE = { credits: {}, evidence: { RESULT: 0 } };

Deno.test("vaquill case law: every paged list promises one page and shares one billing shape", async () => {
    const bundle = await testBundle();
    const keys = new Set<string>();
    for (const [id, { input, credits }] of Object.entries(PAGES)) {
        const usage = bundle.endpoints[id].usage;
        keys.add(`${usage.evidence.$fn.key} ${usage.consolidate?.$fn.key}`);
        assertEquals(await estimateEndpoint(await testSealedUnit(id), input), {
            credits: { default: credits },
            evidence: { RESULT: 1 },
        }, id);
    }
    assertEquals(keys.size, 1);
});

Deno.test("vaquill case law: an empty page is free, whether the vendor charges it or refunds it", async () => {
    for (const [id, { fixture, input, credits }] of Object.entries(PAGES)) {
        for (const creditsConsumed of [credits, 0]) {
            const result = await replay(id, fixture, input, {
                results: [],
                count: 0,
                creditsConsumed,
            });
            assertEquals(result.httpStatus, 200, id);
            assertEquals(result.usage, FREE, `${id} at ${creditsConsumed}`);
            assertEquals(
                "creditsConsumed" in (result.output as Record<string, Json>),
                false,
                id,
            );
        }
    }
});

Deno.test("vaquill case law: a stored answer (`stale: true`) is free with its rows", async () => {
    const stale = { stale: true, creditsConsumed: 0 };
    for (
        const [id, fixture, input] of [
            ...Object.entries(PAGES).map(([id, p]) =>
                [id, p.fixture, p.input] as const
            ),
            ["vaquill#us/cases/{case_id}", "case", {
                pathParams: { case_id: CASE },
            }],
            ["vaquill#us/judges/{judge_id}", "judge", {
                pathParams: { judge_id: JUDGE },
            }],
            ["vaquill#us/opinions/batch", "opinions-batch", {
                body: { opinionIds: [OPINION] },
            }],
        ] as [string, string, RunInput][]
    ) {
        const result = await replay(id, fixture, input, stale);
        assertEquals(result.usage, FREE, id);
    }
});

Deno.test("vaquill case law: a timed-out search and an opinion with no text are free", async () => {
    const search = PAGES["vaquill#us/cases/search"];
    assertEquals(
        (await replay("vaquill#us/cases/search", search.fixture, search.input, {
            textSearchTimedOut: true,
            creditsConsumed: 0,
        })).usage,
        FREE,
    );
    assertEquals(
        (await replay("vaquill#us/opinions/{opinion_id}", "opinion", {
            pathParams: { opinion_id: OPINION },
            queryParams: { format: "text" },
        }, { bodyUnavailable: true, body: "", creditsConsumed: 0 })).usage,
        FREE,
    );
});

Deno.test("vaquill case law: an unknown and a withdrawn id are data, and bill nothing", async () => {
    for (const status of [404, 410]) {
        const result = await replay(
            "vaquill#us/cases/{case_id}",
            "case",
            {
                pathParams: { case_id: CASE },
            },
            { detail: "Case not available" },
            status,
        );
        assertEquals(result.httpStatus, status);
        assertEquals(result.isProviderError, true);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    }
});

Deno.test("vaquill case law: batches promise distinct ids and bill what was served", async () => {
    const other = "USCASE_0123456789ABCDEF0123";
    assertEquals(
        await estimateEndpoint(
            await testSealedUnit("vaquill#us/cases/batch"),
            { body: { caseIds: [CASE, other, CASE] } },
        ),
        { credits: { default: 2 }, evidence: { RESULT: 2 } },
    );
    // the rate table replays the settle: two ids asked, one served, 1 billed
    assertEquals(
        await estimateEndpoint(
            await testSealedUnit("vaquill#us/opinions/batch"),
            { body: { opinionIds: [OPINION, OPINION] } },
        ),
        { credits: { default: 2 }, evidence: { RESULT: 1 } },
    );
});

const RESOLVE = "vaquill#us/cases/resolve";

Deno.test(`${RESOLVE}: a citation not found is free, and a repeat is billed once`, async () => {
    // the vendor charges 3: resolved, ambiguous, and one distinct miss
    // spelled two ways. `unparsed` is free on both sides.
    const result = await replay(RESOLVE, "cases-resolve", {
        body: {
            citations: [
                "410 U.S. 113",
                "1 Sample 2",
                "999 U.S. 999",
                "999 U. S. 999",
                "not a citation",
            ],
        },
    }, {
        results: [
            { index: 0, input: "410 U.S. 113", status: "resolved" },
            { index: 1, input: "1 Sample 2", status: "ambiguous" },
            { index: 2, input: "999 U.S. 999", status: "not_found" },
            { index: 3, input: "999 U. S. 999", status: "not_found" },
            { index: 4, input: "not a citation", status: "unparsed" },
        ],
        count: 5,
        resolved: 1,
        distinctCitations: 3,
        creditsConsumed: 3,
    });
    // the claim is declined, not disputed: no `mismatch` key
    assertEquals(result.usage, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });
    assertEquals(
        "creditsConsumed" in (result.output as Record<string, Json>),
        false,
    );
});

Deno.test(`${RESOLVE}: the estimate is a ceiling for a list and for a document`, async () => {
    const unit = await testSealedUnit(RESOLVE);
    const promised = async (body: Record<string, Json>) =>
        (await estimateEndpoint(unit, { body })).evidence.RESULT;
    assertEquals(
        await promised({ citations: ["410 U.S. 113", "410 U. S. 113"] }),
        1,
    );
    // two full citations and a short form: at most two can bill
    const brief = "See Roe v. Wade, 410 U.S. 113, 120 (1973); Brown v. " +
        "Board, 347 U.S. 483 (1954). Id. at 490.";
    assert(await promised({ text: brief }) >= 2);
    assertEquals(await promised({ text: "No citation here." }), 0);
    // the vendor refuses a text with more than 300 distinct citations
    assertEquals(await promised({ text: "1 U.S. 2; ".repeat(1000) }), 300);
});

Deno.test("vaquill case law: malformed ids, unpriced options and unknown keys never reach the wire", async () => {
    const refused: [string, string, RunInput][] = [
        ["vaquill#us/cases/{case_id}", "case", {
            pathParams: { case_id: "410 U.S. 113" },
        }],
        ["vaquill#us/cases/search", "cases-search", { body: {} }],
        ["vaquill#us/cases/changes", "cases-changes", { queryParams: {} }],
        ["vaquill#us/cases/changes", "cases-changes", {
            queryParams: { since: "yesterday" },
        }],
        ["vaquill#us/courts/{court_id}", "court", {
            pathParams: { court_id: "scotus" },
        }],
        // both add a charge the vendor publishes nowhere
        ["vaquill#us/judges/{judge_id}", "judge", {
            pathParams: { judge_id: JUDGE },
            queryParams: { include: "stats" },
        }],
        [RESOLVE, "cases-resolve", {
            body: { citations: ["410 U.S. 113"], includeStatus: true },
        }],
    ];
    for (const [id, fixture, input] of refused) {
        await assertRejects(
            () => replay(id, fixture, input),
            Error,
            "INVALID_INPUT",
            `${id} ${JSON.stringify(input)}`,
        );
    }
});

Deno.test({
    name: "vaquill case law live (gated on VAQUILL_API_KEY)",
    ignore: liveSkip("vaquill"),
    fn: async () => {
        const live = async (id: string, input: RunInput) => {
            const result = await runEndpoint({
                unit: await testSealedUnit(id),
                input,
                mode: "live",
            });
            assertEquals(
                result.isProviderError,
                false,
                `${id} ${JSON.stringify(result.output)}`,
            );
            // a drifted rate card rides out here
            assertEquals(result.usage.mismatch, undefined, id);
            return result.output as Record<string, Json>;
        };
        await live("vaquill#us/courts", { queryParams: { limit: 1 } });
        const resolved = await live(RESOLVE, {
            body: { citations: ["410 U.S. 113"] },
        });
        const row = (resolved.results as { case: { caseId: string } }[])[0];
        await live("vaquill#us/cases/{case_id}", {
            pathParams: { case_id: row.case.caseId },
        });
    },
});
