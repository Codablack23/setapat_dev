import SearchIcon from '@/app/icons/search';

const Searchbar = () => {
    return (
        <div className="lg:hidden">
            <div className="flex bg-[#f0f0f0] pr-2 pl-[15px] h-[56px] w-full rounded-md items-center">
                <input type="text" placeholder="Search for design type" className="bg-transparent text-setapat-black placeholder:text-[#A8A8A8] outline-0 placeholder:text-gray-[#737171]  text-sm sm:text-base"  />
                <button className="ml-auto h-12 w-12 flex items-center justify-center">
                  <SearchIcon width={24} height={24}/>
                </button>
            </div>
          </div>
    );
}
 
export default Searchbar;