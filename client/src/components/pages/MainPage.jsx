import { Outlet } from "react-router-dom"
import Header from "../Layout/Header"
import FeaturedPlaces from "../Places/FeaturedPlaces"
import SearchLayout from "./SearchLayout"

function MainPage() {

    return (
        <main>
            <Header/>
            <Outlet/>
            <div className="rewards">
                <img src="\public\images\Screenshot 2026-01-09 200553.png" alt="" />
            </div>
            {/* <FeaturedPlaces/> */}
        </main>
    )
}
export default MainPage