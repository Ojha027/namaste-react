import { RESTO_URL } from "../../utils/constant";

const RestuCard = ({ info }) => {
  // const { restaurants } = info;
  // DESTRUCTING -({resName,cusine})<=> const {resName,cusine}=props; <=>( const resname=props.resname  , const cusine=props.cuisine)
  // child component props ko as an object leta hai js object hai props and js ko hm {} isk eandr likhte in jsx
  return (
    <div className="body">
      <div className="restucard" style={{ backgroundColor: "#f0f0f0" }}>
        <img className="cardimg" src={RESTO_URL + info.cloudinaryImageId} />
        <h3>{info.name}</h3>
        <h4>{info.cuisines.join(", ")}</h4>
        <h4>{info.avgRatingString} ⭐</h4>
        <h4>{info.sla.slaString}</h4>
      </div>
    </div>
  );
};
export default RestuCard;
