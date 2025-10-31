import CurrencySwapForm from '@molecules/CurrencySwapForm';
import { Box, Grid, Typography } from '@mui/material';

const CurrencySwapPage = () => {
  return (
    <Box sx={{ width: '100%', maxWidth: 600 }} className="pt-4">
      <Grid container spacing={2} direction="column" alignItems="center">
        <Typography variant="h5">Swap</Typography>
        <CurrencySwapForm />
      </Grid>
    </Box>
  );
};

export default CurrencySwapPage;
