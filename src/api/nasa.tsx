import axios from 'axios';
import { stripHtml, deriveSubject, deriveTelescope, deriveDistance } from '../utils';
import { Apod, RawApod } from '../types';

// APOD Basic JSON (science.nasa.gov). Public, no API key.
// Docs: "APOD Feed And API User Guide" — dates in requests use legacy YYMMDD codes.
const nasa = axios.create({
    baseURL: 'https://science.nasa.gov/wp-json/wp/v2',
    timeout: 20000,
});

const PER_PAGE = 25; // server cap

// ---- debug logging (dev builds only) ----
type Timed = { _start?: number };

nasa.interceptors.request.use((config) => {
    console.log('api request', `${config.baseURL}${config.url}`, config.params ?? {});
    return config;
});

nasa.interceptors.response.use(
    (res) => {
        console.log('api response', res)
        return res;
    },
    (err) => {
        console.log('api error',`${err.response} ${err.code} ${err.message}`);
        return Promise.reject(err);
    },
);


export const toLegacy = (iso: string) => iso.slice(2).replace(/-/g, '');


const sized = (url: string, width: number) => {
    if (!url) return null;
    if (!url.includes('/dynamicimage/')) return url;
    return `${url.split('?')[0]}?w=${width}&fit=clip`;
}

// mp4 <source> or embed <iframe> inside basic_html
const videoOf = (html: string) => {
    const m = html.match(/<source[^>]+src="([^"]+)"/i) ?? html.match(/<iframe[^>]+src="([^"]+)"/i);
    return m ? m[1] : null;
}

const toApod = (r: RawApod): Apod => {
    const explanation = stripHtml(r.explanation)
        .replace(/\s*Tomorrow'?s picture:.*$/i, '') // trailing "Tomorrow's picture: …" teaser
        .trim();
    const credit = stripHtml(r.credit || r.copyright).replace(/^(image\s+)?credits?:\s*/i, '') || '';
    const isVideo = r.media_type !== 'image';
    return {
        id: r.date,
        date: r.date,
        title: stripHtml(r.title),
        explanation,
        credit,
        isVideo,
        imageUrl: sized(r.hdurl, 1200),
        hdUrl: r.hdurl || null,
        videoUrl: isVideo ? videoOf(r.basic_html ?? '') : null,
        pageUrl: r.permalink || r.url || null,
        subject: deriveSubject(`${r.title} ${explanation}`),
        telescope: deriveTelescope(`${credit} ${explanation}`),
        distance: deriveDistance(explanation),
    };
}

export const getApods = async (startDate: string, endDate?: string): Promise<Apod[]> => {
    const params: any = { date_from: toLegacy(startDate), per_page: PER_PAGE };
    if (endDate) params.date_to = toLegacy(endDate);

    const items: RawApod[] = [];
    for (let page = 1; ; page++) {
        const res = await nasa.get<RawApod[]>('/apod-basic', { params: { ...params, page } });
        items.push(...res.data);
        const totalPages = Number(res.headers['x-wp-totalpages'] ?? 1);
        if (page >= totalPages || res.data.length < PER_PAGE) break;
    }
    return items.map(toApod).sort((a, b) => b.date.localeCompare(a.date));
}

export const getLatestApods = async (count = 10): Promise<Apod[]> => {
    const { data } = await nasa.get<RawApod[]>('/apod-basic', { params: { per_page: Math.min(count, PER_PAGE) } });
    return data.map(toApod).sort((a, b) => b.date.localeCompare(a.date));
}

export const getApod = async (date: string): Promise<Apod> => {
    const { data } = await nasa.get<RawApod>(`/apod-basic/${toLegacy(date)}`);
    return toApod(data);
}

// a readable message for the error screen
export const errorText = (e: unknown) => {
    if (axios.isAxiosError(e)) {
        if (e.code === 'ECONNABORTED') return 'NASA is taking too long to respond. Try again.';
        if (!e.response) return 'No internet connection.';
        const s = e.response.status;
        if (s === 404) return 'No picture found for that date.';
        if (s === 429) return 'Too many requests. Try again later.';
        if (s >= 500) return 'NASA servers are down right now. Try again later.';
    }
    return 'Something went wrong. Please try again.';
}
