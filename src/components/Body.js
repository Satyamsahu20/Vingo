import ResCard, {withPromotedLabel} from "./ResCard";
import { restaurantList } from "../utils/mockData";
import { useState, useEffect, useContext} from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { list } from "postcss";
import UserContext from "../utils/UserContext";
import { API_KEY } from "../utils/constants";

const Body = () => {
    
    const [listOfRestaurant, setlistOfRestaurant] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchText, setSearchText] = useState("")

    const RestaurantCardPromoted = withPromotedLabel(ResCard)


    // console.log("Body-render", listOfRestaurant)

    useEffect(() => {
        // console.log("useEffect Called of Body");
        fetchData(); 
    });

    const fetchData = async () => {
        const data = await fetch(API_KEY)
        
        const json = await data.json();
        // console.log(json)

        setlistOfRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    // if(listOfRestaurant.length === 0) {
    //     return <Shimmer />
    // }


    // console.log("Body Rendered")

    const onlineStatus = useOnlineStatus();

    if(onlineStatus === false){
        return (
            <h1>Looks Like You are Offline !!! Please Check Your Internet Connection</h1>
        )
    }

    const {loggedInUser, setUserName} = useContext(UserContext)

    return listOfRestaurant.length === 0 ? ( 
        <Shimmer/> 
    ):(
        <div className="body">
            <div className="filter flex">
                <div className="search m-4 p-4">
                    <input data-testid= "searchInput" type="text" className="border border-solid border-black" value={searchText}
                    onChange={(e) => {
                        setSearchText(e.target.value)
                    }}/>
                    <button className="search-btn px-4 py-2 bg-green-100 m-4 rounded-lg hover:shadow-md hover:shadow-slate-350" onClick={() => {
                        // console.log(searchText)
                        const filteredRestaurant = listOfRestaurant.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()))
                        setFilteredRestaurant(filteredRestaurant)
                    }}>search</button>
                </div>
                <div className="flex items-center">
                    <button className="px-4 py-2 bg-gray-100 rounded-lg hover:shadow-md hover:shadow-slate-350" onClick={() => {
                    const filteredRestaurant = listOfRestaurant.filter((list) => {
                        return list.info.avgRating > 4.5;
                    })
                    setFilteredRestaurant(filteredRestaurant)
                    }}>ShortList the Shop    
                    </button>
                </div>
                <div className="flex items-center m-6">
                    <label>UserName : </label>
                    <input className="border border-black" value={loggedInUser} onChange={(e) => setUserName(e.target.value)}></input>
                </div>

            </div>

            <div className="flex flex-wrap justify-around">
            {/* <restaurant restaurant={restaurantList} /> */}
             {filteredRestaurant.map((restaurants) => (
                <Link key={restaurants.info.id} to={"/restaurants/" + restaurants.info.id}>
                {restaurants.info.avgRating > 4.2 ? (<RestaurantCardPromoted restaurant={restaurants}/>) : <ResCard restaurant={restaurants}/>}
                </Link>
              ))}
            </div>
        </div>
    )
}

export default Body