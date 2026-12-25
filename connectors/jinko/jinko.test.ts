import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, OwnedResource, RunInput } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import {
    liveSkip,
    loadFixture,
    loadResource,
    runEndpoint,
    testBundle,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";

/**
 * The jinko suite. Responses are SYNTHETIC, shaped by the vendor's OpenAPI
 * (public-api.yaml 0.166, read 2026-12-25). What it protects: a booking is
 * someone's real journey, so no caller may reach another customer's trip,
 * and no run may cost more than its estimate.
 */

const HERE = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${HERE}${name}.json`);

const TRIP: OwnedResource = {
    resource: "jinko/trip",
    externalId: "1048576",
    data: {},
    syncedAt: "2026-12-25T10:00:00.000Z",
};
const REFUND = { value: 14250, currency: "USD", decimal_places: 2 };
const BOOKED = {
    trip_id: "1048576",
    status: "fulfilling",
    booking_ref: "JNK7Q2M",
    travelers: [{ last_name: "Doe" }],
};

/** Every endpoint that takes a trip id, with a minimal valid input. */
const OWNED: Record<string, (trip_id: string) => RunInput> = {
    "trip/{trip_id}": (trip_id) => ({ pathParams: { trip_id } }),
    "trip/{trip_id}/ancillaries": (trip_id) => ({ pathParams: { trip_id } }),
    "trip/update": (trip_id) => ({
        body: { trip_id, remove_item: { item_id: "it_1" } },
    }),
    "select_ancillaries": (trip_id) => ({
        body: {
            trip_id,
            item_id: "it_1",
            selections: [{ offer_id: "anc_1", traveler_ref: "pax_1" }],
        },
    }),
    "checkout": (trip_id) => ({ body: { trip_id } }),
    "get_booking": (trip_id) => ({ body: { trip_id } }),
    "get_booking_ancillaries": (trip_id) => ({ body: { trip_id } }),
    "flight_refund_preview": (trip_id) => ({ body: { trip_id } }),
    "flight_refund_commit": (trip_id) => ({
        body: { trip_id, quote_id: "q_1", acknowledged: REFUND },
    }),
    "flight_refund_status": (trip_id) => ({
        body: { trip_id, operation: "svc_9" },
    }),
    "exchange_shop": (trip_id) => ({
        body: {
            trip_id,
            segments_to_exchange: [{
                origin_location: { code: "JFK", type: "airport" },
                destination_location: { code: "CDG", type: "airport" },
                departure_date: "2027-06-20",
            }],
        },
    }),
    "exchange_price": (trip_id) => ({ body: { trip_id, offer_id: "of_1" } }),
    "exchange_commit": (trip_id) => ({ body: { trip_id, offer_id: "of_1" } }),
    "exchange_status": (trip_id) => ({ body: { trip_id } }),
    "hotel_cancel_preview": (trip_id) => ({ body: { trip_id } }),
    "hotel_cancel_commit": (trip_id) => ({
        body: { trip_id, quote_id: "q_1", acknowledged: REFUND },
    }),
    "hotel_cancel_status": (trip_id) => ({
        body: { trip_id, operation: "svc_9" },
    }),
    "car_cancel_preview": (trip_id) => ({ body: { trip_id } }),
    "car_cancel_commit": (trip_id) => ({ body: { trip_id, quote_id: "q_1" } }),
    "car_cancel_status": (trip_id) => ({ body: { trip_id } }),
};

/** Load an endpoint for a workspace that owns TRIP and record every
 *  upstream request. Trip reads answer `trip`, the rest `{}`. */
async function load(id: string, trip: Json = BOOKED) {
    const sent: Request[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "jnk_t_test" }),
            fetch: (url, init) => {
                const request = new Request(url, init);
                sent.push(request);
                return Promise.resolve(
                    Response.json(request.method === "GET" ? trip : {}),
                );
            },
        }),
        resources: {
            owned: (query) =>
                Promise.resolve(
                    query.externalId === undefined ||
                        query.externalId === TRIP.externalId
                        ? [TRIP]
                        : [],
                ),
        },
    });
    return {
        sent,
        endpoint: await engine.load(await testSealedUnit(`jinko#${id}`)),
    };
}

Deno.test("jinko: every endpoint that touches a trip or booking is ownership-gated", async () => {
    const bundle = await testBundle();
    const gated = Object.values(bundle.endpoints)
        .filter((doc) => doc.id.startsWith("jinko#"))
        .filter((doc) => JSON.stringify(doc.input.schema).includes('"trip_id"'))
        .map((doc) => doc.id.slice("jinko#".length))
        .sort();
    assertEquals(gated, Object.keys(OWNED).sort());
    for (const [id, input] of Object.entries(OWNED)) {
        const { sent, endpoint } = await load(id);
        const result = await endpoint.run(input("1048577"));
        assertEquals(result.httpStatus, 404, id);
        assertEquals(result.usage.credits, {}, id);
        assertEquals(sent.length, 0, id);
    }
});

Deno.test("jinko: no run makes more upstream calls than its estimate", async () => {
    for (const [id, input] of Object.entries(OWNED)) {
        const { sent, endpoint } = await load(id);
        const estimate = await endpoint.estimate(input("1048576"));
        const result = await endpoint.run(input("1048576"));
        assertEquals(result.httpStatus, 200, id);
        assertEquals(estimate.credits, { default: sent.length }, id);
        assertEquals(result.usage.credits, estimate.credits, id);
    }
});

Deno.test("jinko: booking calls take the reference from the owned trip, never from the caller", async () => {
    const { sent, endpoint } = await load("hotel_cancel_commit");
    await endpoint.run(OWNED.hotel_cancel_commit("1048576"));
    assertEquals(sent.map((r) => `${r.method} ${r.url}`), [
        "GET https://api.gojinko.com/v1/trip/1048576",
        "POST https://api.gojinko.com/v1/hotel_cancel_commit",
    ]);
    assertEquals(sent[1].headers.get("x-api-key"), "jnk_t_test");
    assertEquals(await sent[1].json(), {
        quote_id: "q_1",
        acknowledged: REFUND,
        booking_ref: "JNK7Q2M",
        last_name: "Doe",
    });
    for (const field of ["booking_ref", "last_name"]) {
        const other = await load("get_booking");
        await assertRejects(() =>
            other.endpoint.run({
                body: { trip_id: "1048576", [field]: "OTHER" },
            })
        );
        assertEquals(other.sent.length, 0);
    }
});

Deno.test("jinko: a trip that is not booked yet answers 409 and is never sent on", async () => {
    const { sent, endpoint } = await load("flight_refund_commit", {
        trip_id: "1048576",
        status: "draft",
    });
    const result = await endpoint.run(
        OWNED.flight_refund_commit("1048576"),
    );
    assertEquals(result.httpStatus, 409);
    assertEquals(result.usage.credits, {});
    assertEquals(sent.length, 1);
    assertEquals(
        (result.output as Record<string, Json>).error_code,
        "NOT_BOOKED",
    );
});

Deno.test("jinko#flight_refund_commit: replays a commit and a quote_drift refusal", async () => {
    const unit = await testSealedUnit("jinko#flight_refund_commit");
    const run = async (name: string) =>
        await runEndpoint({
            unit,
            input: OWNED.flight_refund_commit("1048576"),
            mode: "replay",
            fixture: await fixture(name),
            resources: [TRIP],
        });
    const ok = await run("synthetic-refund-commit");
    assertEquals(ok.output, { operation: "svc_9", state: "in_progress" });
    const drift = await run("synthetic-quote-drift");
    assertEquals(drift.httpStatus, 409);
    assertEquals(drift.usage.credits, {});
    const output = drift.output as Record<string, Json>;
    assertEquals(output.error_code, "quote_drift");
    assertEquals(
        (output.raw as Record<string, Json>).retry_quote_id,
        "q_1",
    );
});

Deno.test("jinko#trip: creates a trip this workspace then owns", async () => {
    const { sent, endpoint } = await load("trip");
    const run = endpoint.run({
        body: { add_item: { trip_item_token: "htl_1" } },
    });
    // the stub answers {}: a trip nobody could own must raise the alarm
    await assertRejects(() => run);
    assertEquals(await sent[0].json(), {
        add_item: { trip_item_token: "htl_1" },
    });
    const created = await runEndpoint({
        unit: await testSealedUnit("jinko#trip"),
        input: { body: { add_item: { trip_item_token: "htl_1" } } },
        mode: "replay",
        fixture: {
            name: "inline",
            description: "a created draft trip",
            calls: [{
                req: { method: "POST", url: "{{request.url}}" },
                res: {
                    status: 200,
                    body: { trip_id: "1048576", status: "draft" },
                },
            }],
        },
    });
    assertEquals(created.usage.credits, { default: 1 });
    assertEquals(created.resources?.provisions, [{
        resource: "jinko/trip",
        externalId: "1048576",
        identifier: "1048576",
        data: {},
    }]);
    await assertRejects(async () =>
        (await load("trip")).endpoint.run({ body: { trip_id: "1048577" } })
    );
});

Deno.test("jinko#trips: lists only owned trips, free and without a call", async () => {
    const { sent, endpoint } = await load("trips");
    const result = await endpoint.run({});
    assertEquals(result.output, {
        count: 1,
        trips: [{ trip_id: "1048576" }],
    });
    assertEquals(result.usage.credits, {});
    assertEquals(sent.length, 0);
});

Deno.test("jinko#checkout: returns the payment page and total, not payment credentials", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("jinko#checkout"),
        input: OWNED.checkout("1048576"),
        mode: "replay",
        fixture: await fixture("synthetic-checkout"),
        resources: [TRIP],
    });
    const output = result.output as Record<string, Json>;
    assertEquals(output.checkout_url, "https://pay.jinko.example/c/abc");
    assertEquals(
        (output.total_amount_money as Record<string, Json>).display,
        "USD 412.50",
    );
    assert(!JSON.stringify(output).includes("tok_secret"));
    assertEquals(output.agent_spt_params, undefined);
    assertEquals(output.accepted_payment_types, undefined);
    const { doc } = await testSealedUnit("jinko#checkout");
    assert(doc.meta.notes?.some((n) => n.includes("charged separately")));
});

Deno.test("jinko/trip resource: releasing never cancels travel", async () => {
    const ops = async (status: number, body: Json) =>
        await loadResource({
            unit: await testResourceUnit("jinko/trip"),
            mode: "replay",
            fixture: {
                name: "inline",
                description: "one trip read",
                calls: [{
                    req: {
                        method: "GET",
                        url: "https://api.gojinko.com/v1/trip/1048576",
                    },
                    res: { status, body },
                }],
            },
        });
    const silent = await loadResource({
        unit: await testResourceUnit("jinko/trip"),
        mode: "replay",
    });
    assertEquals(await silent.release(TRIP), { released: true });
    assertEquals(await (await ops(200, BOOKED)).verify(TRIP), {
        active: true,
    });
    assertEquals(
        await (await ops(200, { ...BOOKED, status: "cancelled" }))
            .verify(TRIP),
        { active: true },
    );
    assertEquals(
        await (await ops(200, { status: "expired" })).verify(TRIP),
        { active: false, inactiveReason: "expired" },
    );
    assertEquals(
        await (await ops(404, { error: { code: "NOT_FOUND" } }))
            .verify(TRIP),
        { active: false, inactiveReason: "http_404" },
    );
    const down = await ops(503, {});
    await assertRejects(() => down.verify(TRIP));
});

Deno.test("jinko searches: accept documented input and refuse the rest", async () => {
    const { sent, endpoint } = await load("flight_search");
    await endpoint.run({
        body: {
            origin: "JFK",
            destination: "CDG",
            departure_date: "2027-06-15",
            return_date: "2027-06-22",
            max_stops: 0,
            departure_time_range: { earliest: "08:00" },
        },
    });
    assertEquals(sent[0].url, "https://api.gojinko.com/v1/flight_search");
    for (
        const [id, body] of [
            ["flight_search", { origin: "New York" }],
            ["flight_search", { origin: "JFK", direct_only: true }],
            ["find_destination", { origins: ["PAR"] }],
            ["hotel_search", { checkin: "15/06/2027" }],
            ["car_search", {
                pick_up: { date_time: "2027-06-15T10:00:00" },
                driver_age: 17,
                residence_country: "FR",
            }],
        ] as [string, Json][]
    ) {
        const bad = await load(id);
        await assertRejects(() => bad.endpoint.run({ body }));
        assertEquals(bad.sent.length, 0);
    }
});

Deno.test({
    name: "jinko#find_destination live: reads cached fares",
    ignore: liveSkip("jinko"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("jinko#find_destination"),
            input: {
                body: { origins: ["PAR"], trip_type: "roundtrip", limit: 1 },
            },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});
