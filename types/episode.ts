export interface Server {
    title: string;
    serverId: string;
}

export interface StreamingQuality {
    title: string;
    serverList: Server[];
}

export interface Streaming {
    title: string;
    qualityList: StreamingQuality[];
}

export interface DownloadUrl {
    title: string;
    url: string;
}

export interface DownloadQuality {
    title: string;
    size: string;
    urlList: DownloadUrl[];
}

export interface Downloads {
    title: string;
    qualityList: DownloadQuality[];
}

export interface EpisodeInfo {
    credit: string;
    encoder: string;
    duration: string;
    type: string;
}

export interface EpisodeDetail {
    title: string;
    animeId: string;
    releaseTime: string;

    defaultStreamingUrl: string;

    hasPrevEpisode: boolean;
    hasNextEpisode: boolean;

    prevEpisode: {
        title: string;
        episodeId: string;
        otakudesuUrl: string;
    } | null;

    nextEpisode: {
        title: string;
        episodeId: string;
        otakudesuUrl: string;
    } | null;

    server: Streaming;

    download: Downloads;

    info: EpisodeInfo;
}

export interface EpisodeResponse {
    details: EpisodeDetail;
}