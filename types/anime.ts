export interface Genre {
    title: string;
    genreId: string;
    otakudesuUrl: string;
}

export interface Episode {
    title: string;
    episodeId: string;
    otakudesuUrl: string;
}

export interface Recommendation {
    title: string;
    animeId: string;
    poster: string;
    otakudesuUrl: string;
}

export interface AnimeDetail {
    title: string;
    japanese: string;
    score: string;
    producers: string;
    type: string;
    status: string;
    episodes: string;
    duration: string;
    aired: string;
    studios: string;
    poster: string;

    synopsis: {
        paragraphList: string[];
    };

    batch: {
        title: string;
        batchId: string;
        otakudesuUrl: string;
    };

    genreList: Genre[];

    episodeList: Episode[];

    recommendedAnimeList: Recommendation[];
}

export interface AnimeDetailResponse {
    details: AnimeDetail;
}