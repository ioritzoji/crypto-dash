import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import CoinChart from "./CoinChart";
const API_URL = import.meta.env.VITE_API_COIN_URL

const CoinInfo = () => {
    const { id } = useParams()

    const [coin, setCoin] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCoin = async () => {
            try {
                const response = await fetch(`${API_URL}/${id}`)
                if (!response.ok) throw new Error("Failed to fetch data")
                const data = await response.json()
                setCoin(data)
            } catch(error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCoin()
    }, [id])

    return (
        <div className="bg-gray-200 max-w-2xl m-auto text-black rounded py-2 px-4 mt-8 flex flex-col gap-4 items-center justify-center">
            <Link to="/" className="text-blue-600 font-bold">⬅️​ Back To Home</Link>
            <h2 className="text-3xl font-bold">{coin ? `${coin.name} (${coin.symbol.toUpperCase()})` : 'Coin Details'}</h2>

            {loading && <p>Loading...</p>}
            {error && <div>{error}</div>}

            {!loading && !error && (
                <>
                    <img className="size-30" src={`${coin.image.large}`} alt={coin.name} />
                    <p className="text-center">{coin.description.en.split(". ")[0] + "."}</p>
                    <p className="font-bold text-xl">Rank: #{coin.market_cap_rank}</p>
                    <p className="font-bold text-xl">Current Price: ${coin.market_data.current_price.usd.toLocaleString("en")}</p>
                    <p>Market cap: {coin.market_data.market_cap.usd.toLocaleString("en")}</p>
                    <p>24h High: ${coin.market_data.high_24h.usd.toLocaleString("en")} </p>
                    <p>24h Low: ${coin.market_data.low_24h.usd.toLocaleString("en")}</p>
                    <p>24h Price Change: ${coin.market_data.price_change_24h.toFixed(2)}{' '}
                         ({coin.market_data.price_change_percentage_24h.toFixed(2)}%)
                    </p>
                    <p>Circulating supply: {coin.market_data.circulating_supply.toLocaleString("en")}</p>
                    <p>Total supply: {coin.market_data.total_supply?.toLocaleString("en") || 'N/A'}</p>
                    <p>All-Time High: ${coin.market_data.ath.usd.toLocaleString("en")} on{' '} {new Date(coin.market_data.ath_date.usd).toLocaleDateString("en")} 
                    </p>
                    <p>All-Time Low: ${coin.market_data.atl.usd.toLocaleString("en")} on{' '} {new Date(coin.market_data.atl_date.usd).toLocaleDateString("en")}</p>
                    <p>Last Updated: {new Date(coin.last_updated).toLocaleDateString("en")}</p>
                    <CoinChart coinId={coin.id} />
                    <div className="text-center flex flex-col gap-2">
                        {coin.links.homepage[0] && (
                            <p>
                                <a className="text-bold text-blue-600" href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer">🌐​ Website</a>
                            </p>
                        )}
                        {coin.links.blockchain_site[0] && (
                            <p>
                                <a className="text-bold text-blue-600" href={coin.links.blockchain_site[0]} target="_blank" rel="noopener noreferrer">🧩​ Blockchain Explorer</a>
                            </p>
                            )}
                        {coin.categories.length > 0 && (
                            <p>Categories: {coin.categories.join(', ')}</p>
                        )}
                    </div>
                    { !loading && !error && !coin && <p>No Data Found!</p>}
                </>
            )}
            
        </div>
    )
}

export default CoinInfo;