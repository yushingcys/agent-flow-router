import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const run = async (id: string, input: unknown, name: string) =>
    await runEndpoint({
        unit: await testSealedUnit(id),
        input: input as Parameters<typeof runEndpoint>[0]["input"],
        mode: "replay",
        fixture: await loadFixture(`${fixtures}${name}.json`),
    });

Deno.test("nhtsa: every endpoint is free and asks for no credential", async () => {
    const docs = Object.values((await testBundle()).endpoints).filter((d) =>
        d.provider === "nhtsa"
    );
    assertEquals(docs.map((d) => d.id).sort(), [
        "nhtsa#recalls/by-campaign",
        "nhtsa#recalls/by-vehicle",
        "nhtsa#recalls/models",
        "nhtsa#vin/{vin}",
    ]);
    for (const doc of docs) {
        assertEquals(doc.usage.model.kind, "FREE", doc.id);
        assertEquals(Object.keys(doc.usage.credits), [], doc.id);
    }
});

Deno.test("nhtsa#recalls/by-vehicle: recalls come through at no charge", async () => {
    const result = await run("nhtsa#recalls/by-vehicle", {
        queryParams: { make: "ford", model: "bronco sport", modelYear: 2022 },
    }, "recalls-by-vehicle-ok");
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const { results } = result.output as {
        results: { NHTSACampaignNumber: string; Remedy: string }[];
    };
    assert(results.length > 0);
    assert(results[0].NHTSACampaignNumber);
});

Deno.test("nhtsa#recalls/by-vehicle: an empty 400 is not reported as an all-clear", async () => {
    const result = await run("nhtsa#recalls/by-vehicle", {
        queryParams: { make: "ford", model: "bronco sprot", modelYear: 2022 },
    }, "recalls-by-vehicle-none");
    assertEquals(result.httpStatus, 400);
    assertEquals(result.isProviderError, true);
    const { message } = result.output as { message: string };
    assert(message.includes("does not prove"), message);
    assert(!message.includes("successfully"), message);
});

Deno.test("nhtsa#recalls/by-campaign: the short campaign number works", async () => {
    const result = await run("nhtsa#recalls/by-campaign", {
        queryParams: { campaignNumber: "26V782" },
    }, "recalls-by-campaign-ok");
    const { results } = result.output as {
        results: {
            NHTSACampaignNumber: string;
            PotentialNumberofUnitsAffected: number;
        }[];
    };
    assertEquals(results[0].NHTSACampaignNumber, "26V782000");
    assertEquals(results[0].PotentialNumberofUnitsAffected, 704152);
});

Deno.test("nhtsa#recalls/models: issueType defaults to recalls", async () => {
    const result = await run("nhtsa#recalls/models", {
        queryParams: { modelYear: 2022, make: "ford" },
    }, "recall-models-ok");
    const { results } = result.output as { results: { model: string }[] };
    assertEquals(results[0].model, "BRONCO");
});

Deno.test("nhtsa#vin/{vin}: one car, without the blank fields", async () => {
    const result = await run("nhtsa#vin/{vin}", {
        pathParams: { vin: "3FMCR9B6*NR******" },
    }, "decode-vin-ok");
    const car = result.output as Record<string, string>;
    assertEquals(car.Make, "FORD");
    assertEquals(car.Model, "Bronco Sport");
    assertEquals(car.ModelYear, "2022");
    assert(Object.values(car).every((v) => v !== "" && v !== null));
});
