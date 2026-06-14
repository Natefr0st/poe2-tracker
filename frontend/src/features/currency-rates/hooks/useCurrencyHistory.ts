import { useQuery } from '@tanstack/react-query';
import { currencyApi } from '../api/currencyApi';

export const useCurrencyHistory = (name: string | null) =>
  useQuery({
    queryKey: ['currency-history', name],
    queryFn: () => currencyApi.getHistory(name!),
    enabled: !!name,
  });
