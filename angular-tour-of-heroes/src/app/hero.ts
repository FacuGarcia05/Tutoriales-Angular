export interface Hero {
    id: number;
    name: string;
    specialty: string;
}

export const HERO_SPECIALTIES = [
    'Strength',
    'Flight',
    'Speed',
    'Technology',
    'Magic'
] as const;