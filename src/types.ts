export type RawApod = {
    date: string;
    explanation: string;
    hdurl: string;
    media_type: string;
    service_version: string;
    title: string;
    thumbnail_url: string;
    url: string;
}

export type Subject = 'Nebula' | 'Galaxy' | 'Star' | 'Planet' | 'Moon' | 'Comet' | 'Asteroid' | 'Black Hole' | 'Supernova' | 'Exoplanet' | 'Other';

export type Apod = {
    id: string;
    date: string;
    explanation: string;
    title: string;
    credit: string;
    isVideo: boolean;
    imageUrl: string | null;
    pageUrl: string | null;
    subject: Subject;
    telescope: string;
    distance: string;
}