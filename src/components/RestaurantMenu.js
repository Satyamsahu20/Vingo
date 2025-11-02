// import { useEffect,useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
// import { MENU_API } from "../utils/constants";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";

const RestaurantMenu = () => {

    // const [resInfo, setResInfo] = useState(null)

    const {resId} = useParams();
    // console.log(resId)

    // useEffect(() => {
    //     fetchMenu();
    // }, [])

    // const fetchMenu = async() => {
    //     const data = await fetch(MENU_API + resId);
    //     const json = await data.json();
    //     console.log(json);
    //     setResInfo(json.data);
    // };

    const resInfo = useRestaurantMenu(resId)

    const [showIndex, setShowIndex] = useState(null)

    if(resInfo === null) {
        return <Shimmer/>
    }


    const { name, costForTwoMessage, cuisines } = resInfo?.cards[2]?.card?.card?.info

    const { itemCards} = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card

    // console.log(resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card)

    const categories = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
       (c) => 
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    )

    // console.log(categories)

    return (
        <div className="text-center my-10">
            <h1 className="font-bold text-2xl">{name}</h1>
            <h2 className="font-bold text-lg">{cuisines.join(", ")} - {costForTwoMessage}</h2>
            {categories.map((category, index) => (
                <RestaurantCategory 
                key={category?.card?.card?.title} 
                data={category?.card?.card} 
                showItems={index === showIndex ? true : false}
                // setShowIndex ={() => setShowIndex(index == showIndex ? null : index)}/>
                setShowIndex ={() => setShowIndex(index)}/>
            ))}
        </div>
    )
}

export default RestaurantMenu;