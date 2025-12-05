export interface Lesson {
    id: number;
    title: string;
    audioSrc: string;
    transcript?: string;
}

export interface VideoItem {
    id: number;
    title: string;
    downloadUrl: string;
    size: string;
    videoUrl?: string;
    transcript?: string;
}

export interface BookItem {
    id: number;
    title: string;
    downloadUrl: string;
    format: string;
}

export interface Unit {
    id: number;
    title: string;
    recordings: Lesson[];
}

export interface Section {
    id: string;
    name: string;
    type: "music" | "video" | "books" | "recordings";
    icon: string;
    lessons?: Lesson[];
    units?: Unit[];
    videos?: VideoItem[];
    books?: BookItem[];
}

export interface Level {
    id: string;
    name: string;
    description: string;
    icon: string;
    gradient: "primary" | "accent";
    sections: Section[];
}
