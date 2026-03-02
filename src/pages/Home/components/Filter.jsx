const Filter = ({ limit, setLimit, filterCoin, setFilterCoin, sort, setSort }) => {

    const handleChange = (e) => {
        setLimit(Number(e.target.value))
    }

    const handleInput = (e) => {
        setFilterCoin(e.target.value)
    }

    return (
        <div className="flex items-center flex-wrap gap-8">
           <input onChange={handleInput} type="text" value={filterCoin} placeholder="Filter coins by name or symbol" className="bg-[#161b22] text-gray-200 p-2 rounded-lg min-w-1/2 grow" name="coins" />
           <div className="flex items-center gap-2">
                <p className="text-white font-bold">Show</p>
                <select className="text-white p-2 bg-[#161b22] rounded-lg" onChange={handleChange} value={limit}>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                </select>
           </div>
           <div className="flex items-center gap-2">
                <p className="text-white font-bold">Sort by:</p>
                <select className="text-white p-2 bg-[#161b22] rounded-lg" value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="market_cap_desc">Market Cap (High To Low)</option>
                    <option value="market_cap_asc">Market Cap (Low To High)</option>
                    <option value="price_desc">Price (High To Low)</option>
                    <option value="price_asc">Price (Low To High)</option>
                    <option value="change_desc">24h Change (High To Low) </option>
                    <option value="change_asc">24h Change (Low To High) </option>
                </select>
           </div>
        </div>
    )
}

export default Filter;