import axios from 'axios';
import type { CurrencyRate, LeagueResponse } from '../types/currency.types';

const api = axios.create({ baseURL: 'http://localhost:3000' });

export const currencyApi = {
  getRates: (): Promise<CurrencyRate[]> =>
    api.get<CurrencyRate[]>('/currency/rates').then((r) => r.data),

  getHistory: (name: string, limit = 100): Promise<CurrencyRate[]> =>
    api
      .get<CurrencyRate[]>(`/currency/rates/${encodeURIComponent(name)}/history`, {
        params: { limit },
      })
      .then((r) => r.data),

  getLeague: (): Promise<LeagueResponse> =>
    api.get<LeagueResponse>('/currency/league').then((r) => r.data),
};
