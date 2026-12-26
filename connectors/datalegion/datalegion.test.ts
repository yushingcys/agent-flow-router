import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);

/** Every billed id: the one pool it drains and the vendor path it sends. */
const PRODUCTS: Record<string, [pool: string, path: string]> = {
    "datalegion#person/work-email": ["person_base_contact", "/person/enrich"],
    "datalegion#person/personal-email": [
        "person_base_contact",
        "/person/enrich",
    ],
    "datalegion#person/mobile": ["person_base_contact", "/person/enrich"],
};
for (const op of ["enrich", "search", "discover"]) {
    for (
        const [product, pool] of [
            ["person/OP/base/no-pii", "person_base"],
            ["person/OP/base/pii", "person_base_contact"],
            ["person/OP/premium/no-pii", "person_premium"],
            ["person/OP/premium/pii", "person_premium_contact"],
            ["company/OP/base", "company_base"],
            ["company/OP/premium", "company_premium"],
        ]
    ) {
        const id = product.replace("OP", op);
        PRODUCTS[`datalegion#${id}`] = [pool, `/${id.split("/")[0]}/${op}`];
    }
}
const FREE = ["clean", "hash/email", "validate"].map((u) =>
    `datalegion#utility/${u}`
);

const bodyFor = (id: string): Record<string, Json> =>
    id.includes("/search/")
        ? { filters: { job_title: "vp of sales" }, limit: 5 }
        : id.includes("/discover/")
        ? { query: "vps of sales at software companies", limit: 5 }
        : id.includes("#person/")
        ? { email: "jane.doe@example.com" }
        : { domain: "stripe.com" };

Deno.test("datalegion: one pool per product, each id on its vendor path", async () => {
    const bundle = await testBundle();
    const docs = Object.values(bundle.endpoints).filter((d) =>
        d.provider === "datalegion"
    );
    assertEquals(
        docs.map((d) => d.id).sort(),
        [...Object.keys(PRODUCTS), ...FREE].sort(),
    );
    for (const [id, [pool, path]] of Object.entries(PRODUCTS)) {
        const doc = bundle.endpoints[id];
        assertEquals(doc.request.method, "POST", id);
        assertEquals(doc.request.url, `https://api.datalegion.ai${path}`, id);
        assertEquals(Object.keys(doc.usage.credits), [pool], id);
    }
});

for (const [id, [pool]] of Object.entries(PRODUCTS)) {
    const list = /\/(search|discover)\//.test(id);
    Deno.test(`${id} (synthetic): each record = one ${pool} credit`, async () => {
        const records = list ? 2 : 1;
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input: { body: bodyFor(id) },
            mode: "replay",
            fixture: await fixture(
                list
                    ? "synthetic-search-page"
                    : id.includes("#person/")
                    ? "synthetic-person-match"
                    : "synthetic-company-match",
            ),
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage, {
            credits: { [pool]: records },
            evidence: { RESULT: records },
        });
    });
}

Deno.test("datalegion search and discover: the hold is the caller's limit, which is required", async () => {
    for (const id of Object.keys(PRODUCTS)) {
        if (!/\/(search|discover)\//.test(id)) continue;
        const unit = await testSealedUnit(id);
        const { limit: _limit, ...unbounded } = bodyFor(id);
        assertEquals(
            (await estimateEndpoint(unit, { body: bodyFor(id) })).evidence,
            { RESULT: 5 },
            id,
        );
        await assertRejects(
            () => estimateEndpoint(unit, { body: unbounded }),
            Error,
            "INVALID_INPUT",
            id,
        );
    }
});

Deno.test("datalegion contact lookups: a match without the contact is filtered upstream", async () => {
    const want: Record<string, [string, string]> = {
        "work-email": ["work_email", "work_email,emails"],
        "personal-email": ["emails.type:personal", "emails"],
        "mobile": [
            "mobile_phone OR phones.type:mobile",
            "mobile_phone,phones",
        ],
    };
    for (const [slug, [required, include]] of Object.entries(want)) {
        let sent: Json = null;
        const loaded = await new Engine({
            transport: directTransport({
                params: () => Promise.resolve({ apiKey: "k" }),
                fetch: (_url, init) => {
                    sent = JSON.parse(String((init as RequestInit).body));
                    return Promise.resolve(
                        new Response('{"error":"not_found"}', { status: 404 }),
                    );
                },
            }),
        }).load(await testSealedUnit(`datalegion#person/${slug}`));
        const result = await loaded.run({
            body: { full_name: "jane doe", company: "acme.com" },
        });
        assertEquals(sent, {
            full_name: "jane doe",
            company: "acme.com",
            required_fields: required,
            include_fields: `legion_id,full_name,linkedin_url,${include}`,
        });
        assert("usage" in result);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    }
});

Deno.test("datalegion utilities: free", async () => {
    const bundle = await testBundle();
    for (const id of FREE) {
        assertEquals(bundle.endpoints[id].usage.model?.kind, "FREE", id);
        assertEquals(
            (await estimateEndpoint(await testSealedUnit(id), {
                body: id.endsWith("/clean")
                    ? { fields: { domain: "https://www.Google.com/about" } }
                    : { email: "Jane.Doe+tag@gmail.com" },
            })).credits,
            {},
            id,
        );
    }
    const result = await runEndpoint({
        unit: await testSealedUnit("datalegion#utility/hash/email"),
        input: { body: { email: "Jane.Doe+tag@gmail.com" } },
        mode: "replay",
        fixture: await fixture("synthetic-utility"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
});

Deno.test("datalegion 404 no-match (synthetic): free, error digested", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("datalegion#person/enrich/base/pii"),
        input: { body: { email: "nobody@example.com" } },
        mode: "replay",
        fixture: await fixture("synthetic-no-match"),
    });
    assertEquals(result.httpStatus, 404);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { error_code?: string }).error_code,
        "not_found",
    );
});
