import { useDispatch } from "react-redux"
import { addItem } from "../utils/cartSlice";

const ItemLists = ({items}) => {
    // console.log(items)
    const dispatch = useDispatch();
    
    const handleAddItem = (item) => {
        dispatch(addItem(item))
    }

    return (
        <div>
            {items.map((item) => (
            <div key={item.card.info.id} className="p-4 m-4 border-b-2 border-gray-300 flex gap-3">
                <div className="w-9/12">
                <div className="text-left pb-3">
                    <span className="text-md">{item.card.info.name}</span>
                    <span className="text-md"> - ₹ {item.card.info.price ? item.card.info.price/100 : item.card.info.defaultPrice/100}</span>
                   { console.log(item) }
                </div>
                <p className="text-xs">{item.card.info.description}</p> 
                </div>
                <div className="3/12 p-1">
                <div className="absolute">
                    <button className="p-1 bg-black shadow-lg mx-[20px] text-white" onClick={() => handleAddItem(item)}>
                        Add +
                    </button>
                </div>
                <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + item.card.info.imageId}
                    className="w-24 h-auto"
                ></img>
                </div>
            </div>
        ))}
        </div> 
)}

export default ItemLists     