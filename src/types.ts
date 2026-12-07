export type RawApod = {
    date: string;              
    post_id: number;
    title: string;
    permalink: string;
    media_type: string;
    explanation: string;       
    url: string;               
    hdurl: string;             
}

export type Subject = 'Nebula' | 'Galaxy' | 'Cluster' | 'Deep field' | 'Other';

export type Apod = {
    id: string;
    date: string;
    explanation: string;
    title: string;
    isVideo: boolean;
    imageUrl: string | null;   
    hdUrl: string | null;      
    pageUrl: string | null;
    subject: Subject;
    telescope: string | null;
    distance: string | null;
}