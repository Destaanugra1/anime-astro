import type { EpisodeResponse } from "../types/episode";
import { request } from "./api";

export const getEpisode = (episodeId: string) =>
    request<EpisodeResponse>(
        `/otakudesu/episode/${episodeId}`
    );