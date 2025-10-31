import { TokenCurrencies } from '../services/api.interface';
import { IsString, IsNumber, IsEnum } from 'class-validator';

export class GetSwapAmountDto {
  @IsString()
  @IsEnum(Object.values(TokenCurrencies))
  currencyToSend: string;

  @IsNumber()
  amountToSend: number;

  @IsString()
  currencyToReceive: string;

  @IsNumber()
  amountToReceive: number;
}
