import type { Activity } from './activity';

export interface Trip {
    id: number;
    name: string;
    destination: string;
    description?: string;
    startDate: string;
    endDate: string;
    activities?: Activity[];
}

export interface TripInput{
    name: string;
    destination: string;
    description?: string;
    startDate: string;
    endDate: string;
}