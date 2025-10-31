import httpClient from '@shared/api/httpClient';
import { useEffect, useState } from 'react';
import type { Currency } from '@shared/interfaces/currency.interface';

export const useCurrency = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getCurrencies = async () => {
      try {
        setIsLoading(true);
        const response = await httpClient.get('/api/tokens/currencies');
        setCurrencies(response.data);
      } catch (error) {
        console.error('Error fetching currencies:', error);
      } finally {
        setIsLoading(false);
      }
    };
    getCurrencies();
  }, []);

  return { currencies, isLoading };
};
