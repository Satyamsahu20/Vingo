import { useState } from "../../node_modules/react"
import ItemLists from "./ItemLists"

const RestaurantCategory = ({data, showItems, setShowIndex}) => {
    // console.log(data)
    // const [showItems, setShowItems] = useState(false);
    const handleClick = () => {
        // console.log("Clicked")
        // showItems ? setShowItems(false) : setShowItems(true)
        // setShowItems(!showItems)
        // setShowIndex((prevIndex) => (prevIndex === showItems ? null : showItems));
        setShowIndex();
    } 
    return(
        <div>
        {/* Header */}
        <div className="bg-gray-100 shadow-lg p-4 w-6/12 mx-auto my-4 cursor-pointer" onClick={handleClick}>
        <div className="flex justify-between">
            <span className="font-bold text-lg">
                {data.title} ({data.itemCards.length})
            </span>
            <span>
                ⬇️
            </span>
        </div>
        {/* AccordianBody */}
        {showItems && <ItemLists items={data.itemCards}/>}
        </div>
        </div>
    )
}

export default RestaurantCategory