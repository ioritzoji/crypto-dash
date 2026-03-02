import Header from "../../components/Header"

const About = () => {
    return(
        <>
            <Header />
            <div className="bg-[#161b22] max-w-xl p-8 rounded-lg m-auto">
                <h2 className="text-3xl font-bold mb-4">About Crypto Dash</h2>
                <p className="mb-2">Crypto dash is a simple React application that displays cryptocurrency data using the CoinGecko API.</p>
                <p className="mb-2">You can explore the top cryptocurrencies by market cap, filter by name or symmbol, and sort them by price, market cap or 24-hour change.</p>
                <p className="mb-2">This project is built as part of a React tutorial to help you understand, hooks, components, state management, and integrating with external APIs.</p>
                <p className="mb-2">Future features might include detailed coin views, favorites, pagination, and much more!</p>
            </div>
        </>
    )
}

export default About