import { request } from "./api";

export interface GenreItem {
    title: string;
    genreId: string;
    otakudesuUrl: string;
}

export interface GenreListResponse {
    genreList: GenreItem[];
}

export interface GenreAnimeCard {
    title: string;
    animeId: string;
    poster: string;
    studios: string;
    score: string;
    episodes: string;
    season: string;
    synopsis: {
        paragraphList: string[];
    };
    genreList: GenreItem[];
}

export interface GenreAnimeResponse {
    animeList: GenreAnimeCard[];
    pagination?: {
        currentPage: number;
        prevPage: number | null;
        hasNextPage: boolean;
        hasPrevPage: boolean;
        nextPage: number | null;
        totalPages: number | null;
    };
}

export const getAllGenres = () =>
    request<GenreListResponse>("/otakudesu/genre");

export const getGenre = (genreId: string, page = 1) =>
    request<GenreAnimeResponse>(`/otakudesu/genre/${genreId}?page=${page}`);
