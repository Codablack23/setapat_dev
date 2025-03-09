import { BackHeader2 } from "../../components/shared/BackHeader";
import FavoriteSearch from "./components/FavoriteSearch";
import Favorites from "./components/Favorites";

export default function Page(){
    return(
        <section className="px-4 pt-[10px]">
            <BackHeader2
            title="Favorite"
            />
            <section className="pt-8">
                <FavoriteSearch/>
                <div className="mt-8">
                    <Favorites/>
                </div>
            </section>
        </section>
    )
}