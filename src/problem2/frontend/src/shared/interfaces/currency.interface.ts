export interface Currency {
  symbol: string;
  name: string;
  icon: string;
}

export interface Price {
  currency: string;
  price: number;
  date: string;
}