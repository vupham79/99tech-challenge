import { Button, FormControl, Grid } from '@mui/material';
import CurrencySelector from '@molecules/CurrencySelector';
import { useCurrency } from '@shared/hooks/useCurrency';
import { useEffect, useMemo, useState } from 'react';
import CurrencyAmountInput from '@molecules/CurrencyAmountInput';
import type { Price } from '@shared/interfaces/currency.interface';
import usePrice from '@shared/hooks/usePrice';
import numeral from 'numeral';
import { SwapVert as SwapVertIcon } from '@mui/icons-material';
import useSwap from '@shared/hooks/useSwap';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const SwapFormSchema = yup.object().shape({
  amountToSend: yup
    .number()
    .min(0, 'Amount to send must be greater than 0')
    .max(1000000, 'Amount to send must be less than 1,000,000')
    .required(),
  currencyToSend: yup.string().required().nullable().default(null),
  currencyToReceive: yup.string().nullable().default(null),
});

const CurrencySwapForm = () => {
  const { currencies, isLoading } = useCurrency();
  const [prices, setPrices] = useState<Price[]>([]);
  const { getPrices } = usePrice();
  const { handleSwap } = useSwap();
  const [amountToReceive, setAmountToReceive] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    watch,
    setValue,
    getValues,
    reset,
  } = useForm<{
    amountToSend: number;
    currencyToSend: string | null;
    currencyToReceive: string | null;
  }>({
    mode: 'onChange',
    resolver: yupResolver(SwapFormSchema),
    defaultValues: {
      amountToSend: 0,
      currencyToSend: null,
      currencyToReceive: null,
    },
  });

  const currencyToSendWatch = watch('currencyToSend');
  const currencyToReceiveWatch = watch('currencyToReceive');
  const amountToSendWatch = watch('amountToSend');

  useEffect(() => {
    getPrices().then((prices) => {
      setPrices(prices);
    });
  }, [getPrices]);

  const isDisabled = useMemo(() => {
    return (
      !currencyToSendWatch || !currencyToReceiveWatch || amountToSendWatch <= 0
    );
  }, [currencyToSendWatch, currencyToReceiveWatch, amountToSendWatch]);

  useEffect(() => {
    if (
      currencyToSendWatch &&
      currencyToReceiveWatch &&
      amountToSendWatch > 0
    ) {
      const priceOfSendCurrency = prices.find(
        (price) =>
          price.currency?.toLowerCase() === currencyToSendWatch?.toLowerCase()
      );
      const priceOfReceiveCurrency = prices.find(
        (price) =>
          price.currency?.toLowerCase() ===
          currencyToReceiveWatch?.toLowerCase()
      );
      if (priceOfSendCurrency && priceOfReceiveCurrency) {
        const amountToReceive = numeral(amountToSendWatch)
          .multiply(priceOfSendCurrency.price)
          .divide(priceOfReceiveCurrency.price)
          .value();
        setAmountToReceive(amountToReceive ?? 0);
      }
    }
  }, [currencyToSendWatch, currencyToReceiveWatch, amountToSendWatch, prices]);

  const onSubmit = async (data: {
    amountToSend: number;
    currencyToSend: string | null;
    currencyToReceive: string | null;
  }) => {
    if (isDisabled) return;
    if (!currencyToSendWatch || !currencyToReceiveWatch) return;
    const response = await handleSwap(
      data.amountToSend,
      data.currencyToSend,
      data.currencyToReceive!
    );
    // TODO: The swap action can also provide new rate to get user confirmation to proceed
    // If there is new rate, show the new rate to the user and ask for confirmation to proceed
    // In this demo, we will just assume the swap is successful and show the success message
    if (response.success) {
      toast.success(response.message);
      reset();
      setAmountToReceive(0);
    } else {
      toast.error(response.message);
    }
  };

  return (
    <FormControl fullWidth component="form" onSubmit={handleSubmit(onSubmit)}>
      <Grid container direction="column" spacing={2}>
        <Grid
          container
          spacing={2}
          direction="column"
          alignItems="center"
          justifyContent="center"
        >
          <Grid container spacing={2}>
            <CurrencySelector
              value={currencyToSendWatch}
              onChange={(value) => {
                setValue('currencyToSend', value);
              }}
              isLoading={isLoading}
              currencies={currencies.filter(
                (currency) => currency.symbol !== currencyToReceiveWatch
              )}
            />
            <CurrencyAmountInput
              label="Amount to send"
              {...register('amountToSend')}
              error={!!errors.amountToSend}
              helperText={errors?.amountToSend?.message ?? ''}
            />
          </Grid>
          <Button
            color="primary"
            onClick={() => {
              const currentCurrencyToSend = getValues('currencyToSend');
              setValue('currencyToSend', getValues('currencyToReceive'));
              setValue('currencyToReceive', currentCurrencyToSend);
            }}
          >
            <SwapVertIcon />
          </Button>
          <Grid container spacing={2}>
            <CurrencySelector
              value={currencyToReceiveWatch}
              onChange={(value) => {
                setValue('currencyToReceive', value);
              }}
              isLoading={isLoading}
              currencies={currencies.filter(
                (currency) => currency.symbol !== currencyToSendWatch
              )}
            />
            <CurrencyAmountInput
              label="Amount to receive"
              disabled={true}
              value={amountToReceive}
            />
          </Grid>
        </Grid>

        <Button
          variant="contained"
          color="primary"
          disabled={isDisabled || !isValid}
          type="submit"
          loading={isSubmitting}
          loadingPosition="start"
          startIcon={<SwapVertIcon />}
        >
          {isSubmitting ? 'Swapping...' : 'Swap'}
        </Button>
      </Grid>
    </FormControl>
  );
};

export default CurrencySwapForm;
