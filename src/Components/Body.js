import RestuCard from "./RestaurantCard";
import restaurant from "../../utils/mockdata";
import { useState, useEffect } from "react";
import { GIF_URL } from "../../utils/constant";
import Shimmer from "./ShimmerUI";

const RestuContainer = () => {
  const [List, setList] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.132352094107986&lng=81.97868529707193&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );

    const json = await data.json();
    console.log(json);
    setList(
      // optional chaining
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
  };
  // conditional rendering
  if (List.length === 0) {
    return <Shimmer />;
  }
  // const arr=useState(restaurant);
  // const List=arr[0];
  // const setList=arr[1];
  return (
    <div className="restu-box">
      <div>
        <button
          className="filtr-btn"
          onClick={() => {
            const filterlist = restaurant.filter((res) => {
              return res.info.avgRating >= 4;
            });
            setList(filterlist);
          }}
        >
          Top Rating Restaurant
        </button>
      </div>
      {List.map((restaurant) => {
        return <RestuCard key={restaurant.info.id} info={restaurant.info} />;
      })}
      {/* props paas kr rahe and child isko as an object lega */}
      {/* <RestuCard
        resName="Meghana Foods"
        cuisine="Biryani ,Dal Tadka,Fast Food"
      />
      <RestuCard resName="KFC" cuisine="Burger,Chicken Fry,Chicken wings" /> */}
    </div>
  );
};
export default RestuContainer;
