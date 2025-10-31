import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { GetTokensApiResponseItem } from './api.interface';
import { AxiosResponse } from 'axios';

@Injectable()
export class ApiService {
  private logger = new Logger();

  constructor(private readonly httpService: HttpService) {}

  async getTokenPrices(): Promise<GetTokensApiResponseItem[]> {
    return new Promise<GetTokensApiResponseItem[]>((resolve, reject) => {
      this.httpService.get('/prices.json').subscribe({
        next: (response: AxiosResponse<GetTokensApiResponseItem[]>) => {
          resolve(response.data || []);
        },
        error: (error: Error) => {
          reject(error);
        },
      });
    });
  }
}
