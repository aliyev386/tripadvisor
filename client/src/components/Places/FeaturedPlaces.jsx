import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { placesFetch } from "../store/slices/placesSlice"

function FeaturedPlaces(){

    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(placesFetch())
    },[dispatch])
    const { featured, loading, error } = useSelector(state => state.places)
    if (loading) return <p>Loading...</p>
    if (error) return <p>Error</p>
    return(
        <>
        <div className="featuredPlacesList">
            <h2>Featured Places</h2>
            <ul>
                {featured.map(place=>(
                    <li key={place.id}>{place.name}</li>
                ))}
            </ul>
    
        </div>
        </>
    )
}
export default FeaturedPlaces