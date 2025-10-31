import { useCallback } from 'react';
import httpClient from '@shared/api/httpClient';
import type { Currency } from '@shared/interfaces/currency.interface';

const usePrice = () => {
  const getPrices = useCallback(async () => {
    const response = await httpClient.get('/api/tokens/prices');
    return response.data;
  }, []);

  const getReceiveAmount = useCallback(
    async (
      amountToSend: number,
      currencyToSend: Currency | null,
      currencyToReceive: Currency
    ) => {
      if (amountToSend <= 0 || !currencyToSend || !currencyToReceive) {
        return 0;
      }
      const response = await httpClient.post('/api/tokens/getSwapAmount', {
        amountToSend,
        currencyToSend,
        currencyToReceive,
      });
      return response.data;
    },
    []
  );

  return { getPrices, getReceiveAmount };
};

export default usePrice;
