/** @format */

import { BackHeader2 } from "../../components/shared/BackHeader";
import FavoriteSearch from "./components/FavoriteSearch";
import Favorites from "./components/Favorites";

export default function Page() {
	return (
		<section className="">
			<BackHeader2 title="Favorite" />
			<div className="lg:px-4 px-[12px]">
				{/* <FavoriteSearch /> */}
				<Favorites />
			</div>
			{/* <div className="border-b border-[#A8A8A8] pt-[170px]"></div> */}
		</section>
	);
}
