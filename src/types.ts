export type Score = 1 | 2 | 3 | 4 | 5;

export interface Indicator {
    id: string;
    category: string;
    text: string;
    frequency?: string;
    description?: string;
}

export interface UploadedFile {
    fileName: string;
    size: number;

    fileUrl: string;
    storagePath: string;

    uploadedAt: string;
    contentType: string;
}

import { Timestamp } from "firebase/firestore";
export interface Student {
    firestoreId?: string;
    id: string;

    ownerId: string;

    name: string;
    class: string;
    nisn: string;

    nis?: string;
    gender?: string;
    birthDate?: string;
    chronologicalAge?: string;

    parentName?: string;
    address?: string;
    phone?: string;

    schoolName?: string;

    indicators: Indicator[];

    createdAt?: Timestamp;
    updatedAt?: Timestamp;

    uploadedFile?: UploadedFile;
}

export interface DailyRecord {
    id: string;
    studentId: string;
    date: string;

    scores: Record<string, Score>;

    activityLog: string;

    summary?: string;

    pdfUrl?: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface CategoryAverage {
    category: string;
    average: number;
}