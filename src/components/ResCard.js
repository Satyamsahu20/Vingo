import { useContext } from "react";
import UserContext from "../utils/UserContext";

const ResCard = (props) => {
    const {restaurant} = props;
    console.log(restaurant)
    const {name, cloudinaryImageId, cuisines, avgRating} = restaurant?.info;
    const {loggedInUser} = useContext(UserContext)
    return(
        <div data-testid= "resCard" className="bg-gray-200 w-[250px] h-[400px] p-4 m-4 hover:bg-gray-300 hover:shadow-black hover:shadow-lg flex flex-col justify-around">
          <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + cloudinaryImageId} 
          alt="res-logo" className="h-[150px] w-[250px]"
          ></img>
          <h4 className="font-bold py-4">
            {/*{restaurant.data.name}*/}
            {name}
          </h4>
          <h4 className="cuisines">
            {cuisines.join(", ")}
          </h4>
          <h4 className="rating text-green-900 font-bold bg-green-300 w-8 text-center p-[2px]">
              {avgRating}
          </h4>
          <h4>User : {loggedInUser}</h4>
        </div>
    )
}

export const withPromotedLabel = (ResCard) => {
  return(props) => {
    return (
      <div>
        <label className="absolute bg-black text-white">Promoted</label>
        <ResCard {...props}/>
      </div>
    )    
  }
}

export default ResCard