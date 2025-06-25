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
		<div onClick={togglePopUp} className="lg:hidden cursor-pointer mt-[12px]">
			<div className="flex bg-[#f0f0f0] ] pl-[15px] h-[56px] w-full rounded-md items-center justify-between">
				<p
					className="text-sm bg-transparent text-setapat-black sm:text-base"
				>Search for design types</p>
				<button className="flex items-center w-12 h-12">
					<SearchIcon width={24} height={24} />
				</button>
			</div>
			{shown ? <SearchDesignTypeModal togglePopUp={togglePopUp} /> : null}
			
		</div>
	);
};

export default Searchbar;
