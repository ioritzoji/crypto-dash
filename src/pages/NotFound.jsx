import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="flex flex-col justify-center items-center">
            <h2 className="text-4xl font-bold p-10">404 - Page Not Found</h2>
            <Link to="/" className="p-2 rounded-lg text-lg bg-gray-200 text-black w-max ">⬅️​ Go Back Home</Link>
        </div>  
    )
}

export default NotFound;