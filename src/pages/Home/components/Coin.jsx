import { Link } from "react-router-dom";

const Coin = ({ coin }) => {
    const symbol = coin.symbol;
    const dayPrice = coin.price_change_percentage_24h;
    const marketCap = coin.market_cap;

    return (
        <Link to={`/coin/${coin.id}`} >
            <div className="text-white p-4 rounded-lg bg-[#161b22] hover:-translate-y-1 transition-transform duration-200">
                <div className="flex items-center gap-4 mb-4">
                    <img src={coin.image} className="size-10" />
                    <div>
                        <h3 className="font-bold text-xl">{coin.name}</h3>
                        <small>{symbol.toUpperCase()}</small>
                    </div>
                </div>

                <p className="">Price: ${coin.current_price}</p>
                <p className={dayPrice > 0 ? 'text-green-400' : 'text-red-400'}>{dayPrice ? dayPrice.toFixed(2) : "NaN"} %</p>
                <p className="">Market Cap: {marketCap.toLocaleString("en-US")}</p>
            </div>
        </Link>
    )
}

export default Coin;