import { useQuery } from '@tanstack/react-query';
import { currencyApi } from '../api/currencyApi';

export const useCurrencyRates = () =>
  useQuery({
    queryKey: ['currency-rates'],
    queryFn: currencyApi.getRates,
    refetchInterval: 60_000,
  });

export const useLeague = () =>
  useQuery({
    queryKey: ['league'],
    queryFn: currencyApi.getLeague,
    refetchInterval: 5 * 60_000,
  });
