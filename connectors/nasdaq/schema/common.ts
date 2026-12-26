import { z } from "zod";

/** Path codes shared by the Nasdaq Data Link endpoints. */
const code = (text: string) =>
    z.string().regex(/^[A-Za-z0-9_.-]+$/).describe(text);

export const zTablePath = z.strictObject({
    publisher: code("Publisher code, the first half of AR/MWCS."),
    table: code("Table code, the second half of AR/MWCS."),
});

export const zDatabaseCode = code("Database code, the first half of WIKI/FB.");

export const zSeriesPath = z.strictObject({
    database_code: zDatabaseCode,
    dataset_code: code("Series code, the second half of WIKI/FB."),
});
