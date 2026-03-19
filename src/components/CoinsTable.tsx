import { useEffect } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import Coin from "./Coin"

const CoinsTable = ({ coins }: { coins: CoinInterface[] }) => {
    useEffect(() => {
        console.log("CoinsTable renderizado")
    }, [coins])


  return (
    <table className="coins-table">
      <thead>
        <tr>
          <th>Orden</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Cambio 24h</th>
          <th>favorito</th>
        </tr>
      </thead>
      <tbody>
        {coins.map((coin) => (
          <Coin
          key={coin.id}
          id ={coin.id}
          name={coin.name}
          symbol={coin.symbol}
          current_price={coin.current_price}
          price_Change_percentage_24h={coin.price_Change_percentage_24h}
          image={coin.image}
          />
        ))}
      </tbody>
    </table>
  )
}

export default CoinsTable