// Central Lecture Data Export (matching reference repository contract)
import { LECTURE_PAGES_1_TO_4 } from "./lecturePages1to4.js";
import { LECTURE_PAGES_5_TO_8 } from "./lecturePages5to8.js";
import { PAGE_REVIEWS, HIGH_YIELD_REVIEW } from "./lectureReviews.js";

export const ACADEMY_PAGES = [...LECTURE_PAGES_1_TO_4, ...LECTURE_PAGES_5_TO_8];
export { PAGE_REVIEWS, HIGH_YIELD_REVIEW };
