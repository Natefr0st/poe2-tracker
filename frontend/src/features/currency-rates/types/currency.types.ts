export interface CurrencyRate {
  id: string;
  name: string;
  icon: string;
  chaosEquivalent: number;
  divineEquivalent: number;
  league: string;
  createdAt: string;
}

export interface LeagueResponse {
  league: string;
}
