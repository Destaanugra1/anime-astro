import { request } from "./api";
import type { HomeResponse } from "../types/home";
import type { AnimeDetailResponse } from "../types/anime";

export interface FeaturedAnime {
    title: string;
    poster: string;
    animeId: string;
    episodes: string;
    synopsis: string;
    genres: string[];
    score: string;
}

export const getFeaturedAnime = async (limit = 5): Promise<FeaturedAnime[]> => {
    const home = await request<HomeResponse>("/otakudesu/home");
    const ongoing = home.ongoing.animeList.slice(0, limit);

    const featured = await Promise.all(
        ongoing.map(async (anime) => {
            try {
                const details = await request<AnimeDetailResponse>(
                    `/otakudesu/anime/${anime.animeId}`
                );
                return {
                    title: anime.title,
                    poster: anime.poster,
                    animeId: anime.animeId,
                    episodes: anime.episodes,
                    synopsis: details.details.synopsis.paragraphList[0] || "",
                    genres: details.details.genreList.slice(0, 4).map((g) => g.title),
                    score: details.details.score || "",
                };
            } catch {
                return {
                    title: anime.title,
                    poster: anime.poster,
                    animeId: anime.animeId,
                    episodes: anime.episodes,
                    synopsis: "",
                    genres: [],
                    score: "",
                };
            }
        })
    );

    return featured;
};
