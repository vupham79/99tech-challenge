import { TextField } from '@mui/material';

interface CurrencyAmountInputProps {
  label: string;
  disabled?: boolean;
  value?: number;
  error?: boolean;
  helperText?: string;
}

const CurrencyAmountInput = ({
  label = 'Amount',
  disabled = false,
  value,
  error = false,
  helperText = '',
  ...props
}: CurrencyAmountInputProps) => {
  return (
    <TextField
      InputProps={{
        sx: {
          height: '3rem',
        },
      }}
      label={label}
      type="number"
      disabled={disabled}
      value={value}
      error={error}
      helperText={helperText}
      {...props}
    />
  );
};

export default CurrencyAmountInput;
