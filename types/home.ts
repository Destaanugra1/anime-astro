export interface HomeAnime {
    title: string;
    poster: string;
    episodes: string;
    animeId: string;
    latestReleaseDate: string;
    releaseDay: string;
    otakudesuUrl: string;
}

export interface HomeResponse {
    ongoing: {
        otakudesuUrl: string;
        animeList: HomeAnime[];
    };

    completed: {
        otakudesuUrl: string;
        animeList: HomeAnime[];
    };
}