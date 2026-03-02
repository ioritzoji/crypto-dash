import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Filter from "./components/Filter";
import Coin from "./components/Coin";
const API_URL = import.meta.env.VITE_API_URL

const Home = () => {
    const [coins, setCoins] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [limit, setLimit] = useState(10)
    const [filterCoin, setFilterCoin] = useState('')
    const [sort, setSort] = useState('market_cap_desc')


    useEffect(() => {
        const fetchCoins = async () => {
            try {
                const res = await fetch(`${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`)
                if (!res.ok) throw new Error("Failed to fetch data")
                const data = await res.json()
                setCoins(data)
            } catch(error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }  
        }

        fetchCoins()
    }, [limit]) 

    const filteredCoins = coins.filter((coin) => {
        return coin.name.toLowerCase().includes(filterCoin.toLowerCase()) || coin.symbol.toLowerCase().includes(filterCoin.toLowerCase())
    })
        .slice()
        .sort((a, b) => {
            switch (sort) {
                case 'market_cap_desc':
                    return b.market_cap - a.market_cap;
                case 'market_cap_asc':
                    return a.market_cap - b.market_cap;
                case 'price_desc':
                    return b.current_price - a.current_price;
                case 'price_asc':
                    return a.current_price - b.current_price;
                case 'change_desc':
                    return b.price_change_percentage_24h - a.price_change_percentage_24h;
                case 'change_asc':
                    return a.price_change_percentage_24h - b.price_change_percentage_24h;
                
            }
        })

    return (
        <>
            <Header />
            <h1 className="text-3xl text-white font-bold mb-8">🚀​ Crypto Dash</h1>
            <Filter limit={limit} setLimit={setLimit} filterCoin={filterCoin} setFilterCoin={setFilterCoin} sort={sort} setSort={setSort} />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(301px,1fr))] gap-4 mt-20">
                {filteredCoins.map(coin => (
                    <Coin 
                        key={coin.id}
                        coin={coin}
                    />
                ))}
            </div>
        </>
    )
}

export default Home;