import { CDN_URL } from "./utils/constants";
const RestaurantCard = ({ resData }) => {
  console.log("restaurant card", resData);
  const { name, cuisines, avgRating, cloudinaryImageId, costForTwo, sla } =
    resData?.info;
  return (
    <div className="restaurant-card">
      <img className="rest-logo" src={`${CDN_URL}${cloudinaryImageId}`} />
      <h2>{name}</h2>
      <h3>{cuisines.join(", ")}</h3>
      <h4>{avgRating} stars</h4>
      <h4>{costForTwo}</h4>
      <h4>{sla.deliveryTime} minutes</h4>
    </div>
  );
};
export default RestaurantCard;
