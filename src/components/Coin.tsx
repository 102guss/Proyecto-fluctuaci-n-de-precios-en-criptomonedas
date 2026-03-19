import type { CoinInterface } from '../interfaces/Coin';
import { useState } from 'react';
const Coin = ({ id, name, symbol, current_price,image, price_Change_percentage_24h }: CoinInterface) => {

    const [isFavorite, setIsFavorite] = useState<boolean>(false)

    const handleFavorites = () => {
        setIsFavorite(!isFavorite)
    }
    return (
        <tr className="coin-card">
            <td>{id}</td>
            <td>
                <div className="coin-main">
                <img src={image} alt={symbol} className="w-10 h-10 rounded-full" />
                    <span className="coin-symbol">{symbol}</span>
                    <div className="coin-text">
                        <div className="coin-name">{name}</div>
                        <div className="coin-code">{symbol}</div>
                    </div>
                </div>
            </td>
            <td>{current_price}</td>
            <td>{price_Change_percentage_24h?.toFixed(2)}</td>
            <td>
                <button onClick={handleFavorites}>
                    {
                        isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
                    }
                </button>
            </td>
        </tr>
    )
};


export default Coin;