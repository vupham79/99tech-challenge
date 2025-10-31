import { BadRequestException, Injectable } from '@nestjs/common';
import { ApiService } from './services/api.service';
import { TokenCurrencies } from './services/api.interface';
import { GetSwapAmountDto } from './dto/get-swap-amount.dto';
import { ConfirmSwapDto } from './dto/confirm-swap.dto';
import numeral from 'numeral';

@Injectable()
export class TokensService {
  private TOKEN_ICON_STORAGE = process.env.TOKEN_ICON_STORAGE;
  constructor(private readonly apiService: ApiService) {}

  getTokenCurrencies() {
    return Object.values(TokenCurrencies).map((currency) => ({
      ...currency,
      icon: this.TOKEN_ICON_STORAGE + currency.icon,
    }));
  }

  getTokenPrices() {
    return this.apiService.getTokenPrices();
  }

  async getSwapAmount(getSwapAmountDto: GetSwapAmountDto) {
    const prices = await this.getTokenPrices();
    const priceOfSendCurrency = prices.find(
      (price) =>
        price.currency?.toLowerCase() ===
        getSwapAmountDto.currencyToSend?.toLowerCase(),
    );
    if (!priceOfSendCurrency) {
      throw new BadRequestException('Invalid currency to send');
    }

    const priceOfReceiveCurrency = prices.find(
      (price) =>
        price.currency?.toLowerCase() ===
        getSwapAmountDto.currencyToReceive?.toLowerCase(),
    );
    if (!priceOfReceiveCurrency) {
      throw new BadRequestException('Invalid currency to receive');
    }
    const amountToReceive =
      numeral(priceOfSendCurrency.price)
        .multiply(getSwapAmountDto.amountToSend)
        .divide(priceOfReceiveCurrency.price)
        .value() ?? 0;

    return {
      amountToReceive,
    };
  }

  async swap(_swapDto: ConfirmSwapDto) {
    // TODO: Implement swap logic
    // Need to check conversion rate again to make sure it's still valid
    // If not valid, return new rate to get user confirmation to proceed

    // Mock delay to simulate swap process
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return {
      message: 'Swap successful',
      statusCode: 200,
      success: true,
    };
  }
}
