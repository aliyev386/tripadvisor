import { use, useEffect } from "react"
import Header from "../Layout/Header"
import { useDispatch, useSelector } from "react-redux"
import { singlePlaceFetch } from "../store/slices/placesSlice"
import { Link, useParams } from "react-router-dom";

function DetailPage() {
    const dispatch = useDispatch();
    const { id } = useParams();

    useEffect(() => {
        dispatch(singlePlaceFetch(id));
    }, [dispatch, id]);

    const place = useSelector((state) => state.placesState.singlePlace);

    if (!place) {
        return (
            <>
                <Header />
                <p>Loading...</p>
            </>
        );
    }
    const total = 5;
    const full = Math.floor(place.rating);
    const half = place.rating % 1 >= 0.5;
    const empty = total - full - (half ? 1 : 0);

    return (
        <>
            <Header />
            <div className="detailContainer">
                <div className="layout">
                    <div className="title">
                        <h1>{place.title}</h1>
                        <div className="reviewLayout">
                            <div className="rating">
                                <p>{place.rating}</p>
                                {[...Array(full)].map((_, i) => (
                                    <span key={"f" + i} className="circle full"></span>
                                ))}
                                {half && <span className="circle half"></span>}
                                {[...Array(empty)].map((_, i) => (
                                    <span key={"e" + i} className="circle empty"></span>
                                ))}
                                <p id="review">{`( ${place.reviewsCount} reviews)`}</p>
                            </div>
                        </div>
                    </div>
                    <div className="buttons3">
                        <button className="link"> <img src="\public\images\share-alt-svgrepo-com.svg" alt="" />Share</button>
                        <button className="link"> <img src="\public\images\pen-svgrepo-com (1).svg" alt="" />Review</button>
                        <button className="savebutton"> <img src="\public\images\heart-svgrepo-com.svg" alt="" /> Save</button>
                    </div>
                </div>
                <div className="photos">
                    {place.photos.map((item) =>
                        <img src={item} alt="" />
                    )}
                </div>
                <div className="layout3">
                    <div>
                        <div className="about">
                            <div>
                                <div>
                                    <h2>About</h2>
                                    <p>{place.description}</p>
                                    <p className="bold">category <span>{place.category}</span></p>
                                    <p className="bold">city <span>{place.city}</span></p>
                                    <p className="bold">Address <span>{place.address}</span></p>
                                    <p className="bold">contact <span>{place.contact.phone}</span></p>

                                </div>
                            </div>

                        </div>
                        {place.isFeatured && (
                            <div className="featuredBadge">
                                <img src="\public\images\PREMIO-TRIPADV.png" alt="" />
                                <div>
                                <p>Travelers’ Choice Best of the Best </p>
                                    <p id="year">2025</p>
                                </div>
                            </div>
                        )}
                        <div className="aboutExtra">
                            <div className="priceBox">
                                <span className="label">Price</span>
                                <span className="price">{place.priceRange}</span>
                            </div>
                            <div className="amenities">
                                <h3>Tags</h3>
                                <div className="amenitiesList">
                                    {place.tags.map((item, i) => (
                                        <span key={i} className="amenity">
                                            {item}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="hours">
                        <h2>Hours</h2>
                        <div className="status">Open now</div>
                        <ul>
                            <li><strong>Sunday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Monday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Tuesday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Wednesday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Thursday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Friday</strong> <span>{place.workingHours}</span></li>
                            <li><strong>Saturday</strong> <span>{place.workingHours}</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

export default DetailPage