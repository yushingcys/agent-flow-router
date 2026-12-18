// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub YouTube Web V2: General search (raw data, recommend V2)",
        summary: "General search (raw data, recommend V2)",
        description:
            "### Purpose:\n- YouTube comprehensive search with multiple filter options for precise result filtering\n\n### Parameters:\n- **search_query**: Search keyword\n- **language_code**: Language code (zh-CN for Chinese, en-US for English)\n- **country_code**: Country code affecting regional relevance\n- **time_zone**: Time zone setting\n\n### Filter Options (select one value for each):\n#### Upload Time (upload_time):\n- `hour`: Uploaded in the past hour\n- `today`: Uploaded today\n- `week`: Uploaded this week\n- `month`: Uploaded this month\n- `year`: Uploaded this year\n\n#### Duration (duration):\n- `short`: Short videos (under 4 minutes)\n- `medium`: Medium length (4-20 minutes)\n- `long`: Long videos (over 20 minutes)\n\n#### Content Type (content_type):\n- `video`: Videos\n- `channel`: Channels\n- `playlist`: Playlists\n- `movie`: Movies\n\n#### Features (feature):\n- `hd`: High definition\n- `4k`: 4K videos\n- `subtitles`: With subtitles\n- `live`: Live streams\n- `creative_commons`: Creative Commons licensed\n- `360`: 360-degree videos\n- `vr180`: VR180 videos\n- `3d`: 3D videos\n- `hdr`: HDR videos\n- `location`: With location info\n- `purchased`: Purchased content\n\n#### Sort By (sort_by):\n- `relevance`: Relevance (default)\n- `upload_date`: Upload date\n- `view_count`: View count\n- `rating`: Rating\n\n### ⚠️ Recommend using V2 version:\n- This endpoint returns raw YouTube data structure that requires manual parsing\n- **For cleaned/structured data, use `/get_general_search_v2` endpoint**, which returns structured...",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_general_search_api_v1_youtube_web_v2_get_general_search_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_general_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
