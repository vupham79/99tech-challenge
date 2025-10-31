import type { Currency } from '@shared/interfaces/currency.interface';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Autocomplete, CircularProgress, TextField } from '@mui/material';

interface CurrencySelectorProps {
  currencies: Currency[];
  isLoading: boolean;
  value?: string | null;
  onChange?: (value: string) => void;
}

const CurrencySelector = ({
  currencies,
  isLoading,
  value,
  ...props
}: CurrencySelectorProps) => {
  return (
    <Autocomplete
      disabled={isLoading}
      disablePortal
      options={currencies}
      getOptionLabel={(option) => option.symbol}
      getOptionKey={(option) => option.symbol}
      sx={{ width: 300 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Select Currency"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {isLoading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      renderValue={(option) => (
        <Grid container spacing={2}>
          <Grid>
            <img src={option.icon} alt={option.symbol} width={30} height={30} />
          </Grid>
          <Grid>
            <Typography variant="body1">{option.symbol}</Typography>
          </Grid>
        </Grid>
      )}
      renderOption={(props, option) => (
        <MenuItem {...props} key={option.symbol}>
          <Grid container spacing={2}>
            <Grid>
              <img
                src={option.icon}
                alt={option.symbol}
                width={30}
                height={30}
              />
            </Grid>
            <Grid>
              <Typography variant="body1">{option.symbol}</Typography>
            </Grid>
          </Grid>
        </MenuItem>
      )}
      onChange={(event, value) => {
        if (props.onChange) {
          props.onChange(value?.symbol as string);
        }
      }}
      value={
        value ? currencies.find((currency) => currency.symbol === value) : null
      }
    />
  );
};

export default CurrencySelector;
