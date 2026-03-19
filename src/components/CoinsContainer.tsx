import { useEffect, useRef, useState } from "react"
import type { CoinInterface } from "../interfaces/Coin"
//import coins from "../data/coins"
import CoinsTable from "./CoinsTable"

const CoinsContainer = () => {


  const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
  const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([]);
  const searchInput = useRef<HTMLInputElement>(null)

useEffect(() => {

//const data = []
fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&_cg_demo_api_key=CG-Mhszj0HQ8vmUejxXZdyWMHG")

.then(response => response.json())
.then(data => {
    setCoinsList(data)
    setCoinsListOriginal(data)
})
.catch(error => {
    console.error("Error al obtener los datos:", error)
})

},[])



  const handleSearch = () => {
    const searchValue = searchInput.current?.value || ''
    const newCoinsList = coinsListOriginal.filter(coin =>
      coin.name.toLowerCase().includes(searchValue.toLowerCase()))
      setCoinsList(newCoinsList)

  }
  return (
    <>
      <input
        className="coins-search"
        type="text"
        placeholder="Buscar moneda"
        ref={searchInput}
        onChange={handleSearch}
      />
      {coinsList.length > 0 ? (<CoinsTable coins={coinsList} />) : 
      (<div>
        <p>No se encntraron resultados{ }</p>
      </div>)}




    </>
  )
}

export default CoinsContainer