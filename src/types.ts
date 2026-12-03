// One item from https://science.nasa.gov/wp-json/wp/v2/apod-basic
export type RawApod = {
    date: string;              // YYYY-MM-DD
    post_id: number;
    title: string;
    permalink: string;
    media_type: 'image' | 'video' | 'iframe' | string;
    explanation: string;       // HTML, starts with "<strong>Explanation:</strong>"
    credit: string;            // HTML (links)
    copyright: string;         // HTML, same as credit
    alt: string;
    url: string;               // same as permalink
    hdurl: string;             // full-size image (poster frame for videos), may be ""
    basic_html: string;        // full APOD page as HTML
    basic_html_url: string;
}

export type Subject = 'Nebula' | 'Galaxy' | 'Star' | 'Planet' | 'Moon' | 'Cluster' | 'Asteroid' | 'Black Hole' | 'Supernova' | 'Exoplanet' | 'Deep field' | 'Other';

export type Apod = {
    id: string;
    date: string;
    explanation: string;
    title: string;
    credit: string;
    isVideo: boolean;
    imageUrl: string | null;   // screen-sized (~1200px) image for cards / hero
    hdUrl: string | null;      // full-resolution image
    videoUrl: string | null;   // mp4 / embed URL when isVideo
    pageUrl: string | null;
    subject: Subject;
    telescope: string | null;
    distance: string | null;
}