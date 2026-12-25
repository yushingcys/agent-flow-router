import { z } from "zod";

/** GET /amazon/page query (https://litescrape.com/docs/amazon-page, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAmazonPageQuery = z.object({
    url: z.string().regex(
        /^https:\/\/(?:www\.)?(amazon\.com|amazon\.ca|amazon\.com\.mx|amazon\.com\.br|amazon\.co\.uk|amazon\.de|amazon\.fr|amazon\.it|amazon\.es|amazon\.nl|amazon\.se|amazon\.pl|amazon\.com\.be|amazon\.ie|amazon\.co\.jp|amazon\.in|amazon\.com\.au|amazon\.sg|amazon\.ae|amazon\.sa|amazon\.com\.tr|amazon\.eg|amazon\.co\.za)\/(?:(?:(?:[A-Za-z0-9_-][A-Za-z0-9_.-]{0,199}\/)?dp\/[A-Z0-9]{10}|gp\/product\/[A-Z0-9]{10}|(?:gp\/(?:bestsellers|new-releases|movers-and-shakers|most-wished-for|most-gifted)|(?:[A-Za-z0-9_-][A-Za-z0-9_.-]{0,199}\/)?zgbs)(?:\/[a-zA-Z0-9_-]{1,80}){0,2}|shop\/[A-Za-z0-9_][A-Za-z0-9_.-]{0,99}\/list\/(?:amzn1\.ideas\.)?[A-Z0-9]{5,32}|deal\/[A-Za-z0-9-]{4,64}|deals|promocode\/[A-Za-z0-9]{5,32})(?:\/ref=[a-zA-Z0-9_.=+-]{1,200})?\/?(?:\?[^\\\s#]{1,1500})?|s\/?\?[^\\\s#]{1,1500}|sp\/?\?(?:[^\\\s#]*&)?seller=A[A-Z0-9]{9,19}(?:&[^\\\s#]{1,1500})?)$/,
    ).describe(
        "Public Amazon product, search, seller, ranking, deal, promotion, or creator list URL. Use an HTTPS link to an Amazon product, search, seller profile, ranking, deal, promotion, or creator idea list. Product links also return the short review quotes that Amazon shows on the product page.",
    ),
    limit: z.number().int().min(1).max(60).describe(
        "Maximum number of items to return. Default 20.",
    ).optional(),
}).strict();
