import type { CoinInterface } from '../interfaces/Coin';
const coins: CoinInterface[] = [
  {
    order: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: 100000,
    priceChange: 10,
    code: "BTC"
  },
  {
    order: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: 100000,
    priceChange: 10,
    code: "ETH"
  },
  {
    order: 3,
    name: "Solana",
    symbol: "SOL",
    price: 100000,
    priceChange: 10,
    code: "SOL"
  },
  {
    order: 4,
    name: "Dogecoin",
    symbol: "DOGE",
    price: 100000,
    priceChange: 10,
    code: "DOGE"
  },
  {
    order: 5,
    name: "Shiba Inu",
    symbol: "SHIB",
    price: 100000,
    priceChange: 10,
    code: "SHIB"
  },
]

export default coins;