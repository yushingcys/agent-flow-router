// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/live inputs. */
export const zQuery = z.object({
    room_id: z.string().describe(
        "TikTok live room id. Get this from `/v1/tiktok/user/live` in `liveRoomUserInfo.roomId` or `liveRoom.id` when the user is live.",
    ),
    user_id: z.string().describe(
        "TikTok numeric user id for the live owner. Get this from `/v1/tiktok/profile` in `user.id`.",
    ),
});
