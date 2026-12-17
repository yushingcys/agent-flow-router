import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import type { Json } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";

const HERE = fromFileUrl(new URL("./", import.meta.url));

async function estimateFor(
    id: string,
    input: { queryParams?: Record<string, Json> },
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "hk_test_key" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate(input);
}

Deno.test("hikerapi: bundle contains expected 6 Instagram graph endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("hikerapi#"))
        .sort();
    assertEquals(ids, [
        "hikerapi#g2/user/followers",
        "hikerapi#g2/user/following",
        "hikerapi#v2/media/comments",
        "hikerapi#v2/user/by/username",
        "hikerapi#v2/user/tag/medias",
        "hikerapi#v3/media/likers",
    ]);
});

Deno.test("hikerapi#v2/user/by/username: returns profile and settles 1 credit", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-user-by-username-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("hikerapi#v2/user/by/username"),
        input: { queryParams: { username: "example_founder", safe_int: true } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as { user: Record<string, unknown> };
    assertEquals(out.user.pk, "25025320");
    assertEquals(out.user.username, "example_founder");
});

Deno.test("hikerapi#g2/user/followers & following: return paginated users and settle 1 credit each", async () => {
    const followers = await runEndpoint({
        unit: await testSealedUnit("hikerapi#g2/user/followers"),
        input: { queryParams: { user_id: "25025320" } },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-user-followers-ok.json`,
        ),
    });
    assertEquals(followers.httpStatus, 200);
    assertEquals(followers.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const fOut = followers.output as {
        response: { users: unknown[] };
        next_page_id: string;
    };
    assertEquals(fOut.response.users.length, 2);
    assertEquals(fOut.next_page_id, "cursor_followers_p2");

    const following = await runEndpoint({
        unit: await testSealedUnit("hikerapi#g2/user/following"),
        input: {
            queryParams: {
                user_id: "25025320",
                page_id: "cursor_following_p1",
            },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-user-following-ok.json`,
        ),
    });
    assertEquals(following.httpStatus, 200);
    assertEquals(following.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
});

Deno.test("hikerapi#v2/user/tag/medias, v2/media/comments, v3/media/likers: settle 1 credit", async () => {
    const tagged = await runEndpoint({
        unit: await testSealedUnit("hikerapi#v2/user/tag/medias"),
        input: { queryParams: { user_id: "25025320", safe_int: true } },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-user-tag-medias-ok.json`,
        ),
    });
    assertEquals(tagged.httpStatus, 200);
    assertEquals(tagged.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });

    const comments = await runEndpoint({
        unit: await testSealedUnit("hikerapi#v2/media/comments"),
        input: {
            queryParams: {
                id: "3169346321139418017",
                sort_order: "recent",
            },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-media-comments-ok.json`,
        ),
    });
    assertEquals(comments.httpStatus, 200);
    assertEquals(comments.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });

    const likers = await runEndpoint({
        unit: await testSealedUnit("hikerapi#v3/media/likers"),
        input: { queryParams: { id: "3169346321139418017" } },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-media-likers-ok.json`,
        ),
    });
    assertEquals(likers.httpStatus, 200);
    assertEquals(likers.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const lOut = likers.output as { users: unknown[]; user_count: number };
    assert(Array.isArray(lOut.users) && lOut.user_count === 2);
});

Deno.test("hikerapi: sends x-access-key header on wire and digests 404 & 422 errors at zero cost", async () => {
    let accessKey: string | null = null;
    let seenUrl = "";
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "hk_test_key" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                accessKey = req.headers.get("x-access-key");
                seenUrl = req.url;
                return Promise.resolve(
                    Response.json(
                        {
                            detail: [
                                {
                                    loc: ["query", "username"],
                                    msg: "Field required",
                                    type: "missing",
                                },
                            ],
                        },
                        { status: 422 },
                    ),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("hikerapi#v2/user/by/username"),
    );
    const res = await loaded.run({ queryParams: { username: "instagram" } });
    assertEquals(accessKey, "hk_test_key");
    assertEquals(
        seenUrl,
        "https://api.hikerapi.com/v2/user/by/username?username=instagram",
    );
    assertEquals(res.isProviderError, true);
    assertEquals(res.httpStatus, 422);
    assertEquals(res.usage, { credits: {}, evidence: {} });
    assertEquals(
        (res.output as Record<string, unknown>).message,
        "Field required",
    );

    const replayed = await runEndpoint({
        unit: await testSealedUnit("hikerapi#v2/user/by/username"),
        input: { queryParams: { username: "no_such_user_xyz" } },
        mode: "replay",
        fixture: await loadFixture(`${HERE}fixtures/synthetic-error.json`),
    });
    assertEquals(replayed.isProviderError, true);
    assertEquals(replayed.httpStatus, 404);
    assertEquals(replayed.usage, { credits: {}, evidence: {} });
    const errOut = replayed.output as Record<string, unknown>;
    assertEquals(errOut.message, "User not found");
    assertEquals(errOut.code, "UserNotFound");
});

Deno.test("hikerapi: estimates per-call cost and rejects invalid inputs", async () => {
    assertEquals(
        await estimateFor("hikerapi#v2/user/by/username", {
            queryParams: { username: "instagram" },
        }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    await assertRejects(
        () =>
            estimateFor("hikerapi#v2/user/tag/medias", {
                queryParams: {},
            }),
        Error,
        "INVALID_INPUT",
    );
    await assertRejects(
        () =>
            estimateFor("hikerapi#v2/media/comments", {
                queryParams: { id: "123", sort_order: "invalid_order" },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "hikerapi#v2/user/by/username live: fetches instagram profile",
    ignore: liveSkip("hikerapi"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("hikerapi#v2/user/by/username"),
            input: { queryParams: { username: "instagram", safe_int: true } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        const out = result.output as { user: Record<string, unknown> };
        assertEquals(out.user.username, "instagram");
    },
});
