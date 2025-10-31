import { Body, Controller, Get, Post } from '@nestjs/common';
import { TokensService } from './tokens.service';
import { GetSwapAmountDto } from './dto/get-swap-amount.dto';
import { ConfirmSwapDto } from './dto/confirm-swap.dto';

@Controller('tokens')
export class TokensController {
  constructor(private readonly tokensService: TokensService) {}

  @Get('currencies')
  getCurrencies() {
    return this.tokensService.getTokenCurrencies();
  }

  @Get('prices')
  getPrices() {
    return this.tokensService.getTokenPrices();
  }

  @Post('getSwapAmount')
  getSwapAmount(@Body() getSwapAmountDto: GetSwapAmountDto) {
    return this.tokensService.getSwapAmount(getSwapAmountDto);
  }

  @Post('swap')
  swap(@Body() swapDto: ConfirmSwapDto) {
    return this.tokensService.swap(swapDto);
  }
}
