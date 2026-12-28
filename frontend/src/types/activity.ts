export interface Activity {
    id: number;
    name: string;
    date: string;
    location?: string;
    notes?: string;
}

export interface ActivityInput {
    name: string;
    date: string;
    location?: string;
    notes?: string;
}