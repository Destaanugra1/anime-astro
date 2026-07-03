import { request } from "./api";
import type { SearchResponse } from "../types/search";

export const searchAnime = (q: string) =>
    request<SearchResponse>(
        `/otakudesu/search?q=${encodeURIComponent(q)}`
    );