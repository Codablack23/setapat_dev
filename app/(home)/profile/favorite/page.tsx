import { BackHeader2 } from "../../components/shared/BackHeader";
import FavoriteSearch from "./components/FavoriteSearch";
import Favorites from "./components/Favorites";

export default function Page(){
    return(
        <section className="px-4">
            <BackHeader2
            title="Favorite"
            />
            <FavoriteSearch/>
            <Favorites/>
            <div className="border-b border-[#A8A8A8] pt-[170px]"></div>
        </section>
    )
}