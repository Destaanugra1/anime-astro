import type { AnimeDetailResponse } from "../types/anime";
import { request } from "./api";

export const getAnime = (animeId: string) =>
    request<AnimeDetailResponse>(
        `/otakudesu/anime/${animeId}`
    );