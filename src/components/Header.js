import {LOGO_URL} from "../utils/constants"
import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => { 
    const [btnNameReact, setbtnNameReact] = useState("Login");
    // console.log("Header-Render");

    // If no dependency Array => useEffect is called on every Render
    // If dependency Array is Empty = [] => useEffect is called on Initial Render (Just Once)
    // If dependency Array is [btnNameReact] => useEffect is called EveryTime btnNameReact is Updated

    // useEffect(() => {
    //     console.log("useEffect Called");
    // }, [btnNameReact])

    const onlineStatus = useOnlineStatus();

    const {loggedInUser} = useContext(UserContext)

    const cartItems = useSelector((store) => store.cart.items)

    console.log(cartItems)

    return( 
        <div className="flex justify-between bg-pink-100 shadow-lg">
            <div className="image2"><img src={LOGO_URL} className="w-40">
            </img></div>
            <div className="flex items-center">
                <ul className="flex p-4 m-4">
                    <li className="px-4">OnlineStatus : {onlineStatus ? "✅" : "❌"}</li>
                    <li className="px-4 font-bold hover:text-slate-500 hover:bg-green-500"><Link to="/">Home</Link></li>
                    {/* <div><a href="/about">About</a></div> */}
                    <li className="px-4 font-bold hover:text-slate-500"><Link to="/about">About</Link></li>
                    <li className="px-4 font-bold hover:text-slate-500"><Link to="/contact">Contact</Link></li>
                    <li className="px-4 font-bold hover:text-slate-500"><Link to="/grocery">Grocery</Link></li>
                    <li className="px-4 mx-5 text-lg font-bold"><Link to={"/Cart"}>Cart - ({cartItems.length} items)</Link></li>
                    <button className="mx-2 px-5 bg-gray-200" onClick={() => {
                        btnNameReact==="Login" ? 
                        setbtnNameReact("Logout"):
                        setbtnNameReact("Login")
                        }}>{btnNameReact}
                    </button>
                </ul>
                <div className="font-bold p-4">{loggedInUser}</div>
            </div>
        </div>
    )
}

const col = {
    color:"white"
}

export default Header