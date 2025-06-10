/** @format */

import { BackHeader2 } from "../../components/shared/BackHeader";
import FavoriteSearch from "./components/FavoriteSearch";
import Favorites from "./components/Favorites";

export default function Page() {
	return (
		<section className="mx-auto sm:max-w-[600px] min-h-screen lg:max-w-[1126px] px-4">
			<BackHeader2 title="Favourite" />
			<div className="md:mt-[45px]">
				{/* <FavoriteSearch /> */}
				<Favorites />
			</div>
			{/* <div className="border-b border-[#A8A8A8] pt-[170px]"></div> */}
		</section>
	);
}
