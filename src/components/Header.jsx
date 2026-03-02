import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="flex items-end justify-end pt-8 text-blue-300 text-lg mb-12" >
            <ul className="flex gap-8">
                <Link to="/" className="cursor-pointer pt-2">Home</Link>
                <Link to="/about" className="cursor-pointer pt-2">About</Link>
            </ul>
        </header>
    )
}

export default Header