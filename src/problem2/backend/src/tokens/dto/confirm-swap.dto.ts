import { IsEnum, IsNumber, IsString } from 'class-validator';
import { TokenCurrencies } from '../services/api.interface';

export class ConfirmSwapDto {
  @IsString()
  @IsEnum(Object.values(TokenCurrencies))
  currencyToSend: string;

  @IsNumber()
  amountToSend: number;

  @IsString()
  @IsEnum(Object.values(TokenCurrencies))
  currencyToReceive: string;
}
