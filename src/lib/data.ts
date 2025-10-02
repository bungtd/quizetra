import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type TierName = 'Rookie' | 'Challenger' | 'Thinker' | 'Strategist' | 'Scholar' | 'Mastermind' | 'Grand Scholar' | 'Quiz Champion' | 'Legend' | 'Grandmaster';

export interface Tier {
    name: TierName;
    range: string;
    minGlory: number;
}

export const tiers: Tier[] = [
    { name: 'Rookie', range: '0 - 499', minGlory: 0 },
    { name: 'Challenger', range: '500 - 1,499', minGlory: 500 },
    { name: 'Thinker', range: '1,500 - 2,999', minGlory: 1500 },
    { name: 'Strategist', range: '3,000 - 4,999', minGlory: 3000 },
    { name: 'Scholar', range: '5,000 - 7,499', minGlory: 5000 },
    { name: 'Mastermind', range: '7,500 - 10,999', minGlory: 7500 },
    { name: 'Grand Scholar', range: '11,000 - 14,999', minGlory: 11000 },
    { name: 'Quiz Champion', range: '15,000 - 19,999', minGlory: 15000 },
    { name: 'Legend', range: '20,000 - 24,999', minGlory: 20000 },
    { name: 'Grandmaster', range: '25,000+', minGlory: 25000 },
];

export interface GameMode {
    id: 'solo' | 'ranked' | 'tournament';
    title: string;
    description: string;
    href: string;
    image: ImagePlaceholder;
}

export const gameModes: GameMode[] = [
    { id: 'solo', title: 'Quiz Solo', description: 'Practice and earn ZetraCoin in this relaxed, single-player mode.', href: '/dashboard/solo', image: PlaceHolderImages.find(p => p.id === 'solo-quiz-bg')! },
    { id: 'ranked', title: 'Battle Ranked', description: 'Compete with 4 other players to climb the ranks and earn GloryMark.', href: '/dashboard/ranked', image: PlaceHolderImages.find(p => p.id === 'ranked-battle-bg')! },
    { id: 'tournament', title: 'Tournaments', description: 'Join scheduled tournaments for big ZetraCoin prizes and glory.', href: '/dashboard/tournaments', image: PlaceHolderImages.find(p => p.id === 'tournament-bg')! },
];
