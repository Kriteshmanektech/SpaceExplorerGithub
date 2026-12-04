import { Apod, Subject } from './types';

// ---- text ----
export function stripHtml(html = '') {
    return html
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
        .replace(/^\s*Explanation:\s*/i, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// ---- dates (local time) ----
const pad = (n: number) => String(n).padStart(2, '0');
const asDate = (iso: string) => new Date(iso + 'T00:00:00');

export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const shiftDate = (iso: string, days: number) => {
    const d = asDate(iso);
    d.setDate(d.getDate() + days);
    return toISO(d);
};
export const daysAgo = (n: number) => shiftDate(toISO(new Date()), -n);

export const dayMonth = (iso: string) => asDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });   // 16 Nov
export const shortDate = (iso: string) => asDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); // Mon 16 Nov
export const longDate = (iso: string) => asDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });  // 16 November 2026

export function greeting() {
    const date = new Date();
    return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

// ---- facts (not in the API, found in the text) ----
const SUBJECTS: [Subject, RegExp][] = [
    ['Deep field', /deep field/i],
    ['Nebula', /nebula|pillars/i],
    ['Cluster', /cluster/i],
    ['Galaxy', /galaxy|galaxies/i],
];
export const deriveSubject = (text: string): Subject =>
    SUBJECTS.find(([, re]) => re.test(text))?.[0] ?? 'Other';


export function glanceOf(a: Apod) {
    return [
        a.subject !== 'Other' ? { label: 'Subject', value: a.subject } : null,
        a.distance ? { label: 'Distance', value: a.distance } : null,
        a.telescope ? { label: 'Captured by', value: a.telescope } : null,
    ].filter(Boolean) as { label: string; value: string }[];
}

// "Nebula · Webb"
export const metaLine = (a: Apod) =>
    [a.subject !== 'Other' ? a.subject : null, a.telescope].filter(Boolean).join(' · ');