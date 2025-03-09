/** @format */
"use client";
import SearchIcon from "@/app/icons/search";
import SearchByDesignType, { SearchDesignTypeModal } from "./SearchDesignType";

import { useState } from "react";

const Searchbar = () => {
	const [shown, setShown] = useState(false);
	function togglePopUp() {
		setShown(!shown);
	}

	return (
		<div onClick={togglePopUp} className="lg:hidden mt-[12px]">
			<div className="flex bg-[#f0f0f0] ] pl-[15px] h-[56px] w-full rounded-md items-center justify-between">
				<input
					type="text"
					disabled
					placeholder="Search for design type"
					className="bg-transparent text-setapat-black placeholder:text-[#A8A8A8] outline-0 
					placeholder:text-gray-[#737171] text-sm sm:text-base"
				/>
				<button className="h-12 w-12 flex items-center">
					<SearchIcon width={24} height={24} />
				</button>
			</div>
			{shown ? <SearchDesignTypeModal togglePopUp={togglePopUp} /> : null}
			
		</div>
	);
};

export default Searchbar;
