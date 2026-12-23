import * as googleTrends from './google-trends.mjs';
import * as vnexpress from './vnexpress-rss.mjs';
import * as wikipedia from './wikipedia-pageviews.mjs';
import * as youtube from './youtube-rss.mjs';
import * as userData from './user-data.mjs';
export const ADAPTERS = [googleTrends, vnexpress, wikipedia, youtube, userData];
