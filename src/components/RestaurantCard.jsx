import { Link } from "react-router-dom"

const RestaurantCard = ({restArray}) => {
  return (
    restArray.map((restDetails)=>{
        return(
          <Link 
      key={restDetails.info.id} 
      to={`/restaurant/${restDetails.info.id}`}
    >
      <div className="m-8 w-full">
        <img 
          className="w-58 h-42 rounded-2xl" 
          src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restDetails.info.cloudinaryImageId}`} 
          alt={restDetails.info.name} 
        />
        <h1 className="font-bold">{restDetails.info.name}</h1>
        <span className="font-bold">{restDetails.info.avgRating}</span>
        <span className="mx-3">{restDetails.info.sla.slaString}</span>
        <p>{restDetails.info.cuisines[0]}</p>
        <p>{restDetails.info.areaName}</p>
      </div>
    </Link>
        )
    })
  )
}

export default RestaurantCard