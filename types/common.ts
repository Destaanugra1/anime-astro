export interface AnimeCard {
  title: string;
  poster: string;
  animeId: string;
  episodes: string;
  latestReleaseDate: string;
  releaseDay: string;
  otakudesuUrl: string;
}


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