/** @format */

import { BackHeader2 } from "../../components/shared/BackHeader";
import FavoriteSearch from "./components/FavoriteSearch";
import Favorites from "./components/Favorites";

<<<<<<< HEAD
export default function Page() {
	return (
		<section className="">
			<BackHeader2 title="Favorite" />
			<div className="lg:px-4 px-[12px]">
				<FavoriteSearch />
				<Favorites />
			</div>
			{/* <div className="border-b border-[#A8A8A8] pt-[170px]"></div> */}
		</section>
	);
}
=======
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
>>>>>>> f2af9bd714c8a73afbf7e2a67d88d1ef2af471b1
