// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_by_nickname inputs. */
export const zQuery = z.object({ nickname: z.string().describe("UP主昵称") });
