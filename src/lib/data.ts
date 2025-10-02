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

export interface User {
    id: string;
    name: string;
    avatar: ImagePlaceholder;
    zetraCoin: number;
    gloryMark: number;
    tier: TierName;
}

const userAvatars = PlaceHolderImages.filter(img => img.id.startsWith('avatar-'));

export const mockUser: User = {
    id: 'user-main',
    name: 'Andi',
    avatar: userAvatars[0] || { id: 'default', description: '', imageUrl: '', imageHint: '' },
    zetraCoin: 7850.50,
    gloryMark: 8120,
    tier: 'Mastermind'
};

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

export interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: number;
}

export const transactionHistory: Transaction[] = [
    { id: 't1', date: '2024-07-21', description: 'Daily Mission Reward', amount: 50 },
    { id: 't2', date: '2024-07-21', description: 'Tournament Entry Fee: "Weekly Wonders"', amount: -100 },
    { id: 't3', date: '2024-07-20', description: 'Quiz Solo Reward', amount: 7.8 },
    { id: 't4', date: '2024-07-20', description: 'Ranked Battle Prize (1st Place)', amount: 5 },
    { id: 't5', date: '2024-07-19', description: 'Withdrawal to Bank Account', amount: -5000 },
    { id: 't6', date: '2024-07-18', description: 'ZetraCoin Purchase (Package B)', amount: 2500 },
];

export interface Match {
    id: string;
    mode: 'Quiz Solo' | 'Battle Ranked' | 'Tournament';
    date: string;
    result: string;
    zetraCoinChange: number;
    gloryMarkChange: number;
}

export const matchHistory: Match[] = [
    { id: 'm1', mode: 'Battle Ranked', date: '2024-07-20', result: '1st/5', zetraCoinChange: 5, gloryMarkChange: 100 },
    { id: 'm2', mode: 'Quiz Solo', date: '2024-07-20', result: '8/10 Correct', zetraCoinChange: 7.8, gloryMarkChange: 0 },
    { id: 'm3', mode: 'Tournament', date: '2024-07-15', result: '3rd/50', zetraCoinChange: 1300, gloryMarkChange: 0 },
    { id: 'm4', mode: 'Battle Ranked', date: '2024-07-14', result: '4th/5', zetraCoinChange: 0, gloryMarkChange: -40 },
];

export interface LeaderboardEntry {
    rank: number;
    user: {
        name: string;
        avatar: ImagePlaceholder;
    };
    gloryMark: number;
    tier: TierName;
}

export const leaderboard: LeaderboardEntry[] = [
    { rank: 1, user: { name: 'Siti', avatar: userAvatars[1] }, gloryMark: 28450, tier: 'Grandmaster' },
    { rank: 2, user: { name: 'Budi', avatar: userAvatars[2] }, gloryMark: 25100, tier: 'Grandmaster' },
    { rank: 3, user: { name: 'Eka', avatar: userAvatars[3] }, gloryMark: 22300, tier: 'Legend' },
    { rank: 4, user: { name: 'Andi', avatar: userAvatars[0] }, gloryMark: 8120, tier: 'Mastermind' },
    { rank: 5, user: { name: 'Dewi', avatar: userAvatars[4] }, gloryMark: 7800, tier: 'Mastermind' },
    { rank: 6, user: { name: 'Fajar', avatar: userAvatars[5] }, gloryMark: 6200, tier: 'Scholar' },
    { rank: 7, user: { name: 'Gita', avatar: userAvatars[6] }, gloryMark: 5500, tier: 'Scholar' },
];
