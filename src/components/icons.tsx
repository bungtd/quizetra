import {
  type LucideProps,
  LayoutDashboard,
  Target,
  Swords,
  Trophy,
  History,
  BarChart3,
  LogOut,
  User,
  Wallet,
  Coins,
  Gem,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

export const Icons = {
  dashboard: LayoutDashboard,
  solo: Target,
  ranked: Swords,
  tournament: Trophy,
  history: History,
  leaderboard: BarChart3,
  logout: LogOut,
  profile: User,
  wallet: Wallet,
  zetraCoin: Coins,
  gloryMark: Gem,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  logo: (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
  ),
};
