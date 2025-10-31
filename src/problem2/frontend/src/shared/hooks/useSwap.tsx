import { useCallback } from 'react';
import httpClient from '@shared/api/httpClient';

const useSwap = () => {
  const handleSwap = useCallback(
    async (
      amountToSend: number,
      currencyToSend: string | null,
      currencyToReceive: string | null
    ) => {
      const response = await httpClient.post('/api/tokens/swap', {
        amountToSend,
        currencyToSend,
        currencyToReceive,
      });
      return response.data;
    },
    []
  );

  return { handleSwap };
};

export default useSwap;
