
interface RateCard{
    standard?:number | string,
    basic?:number | string,
    premium?:number | string,
}


export default function RateCard({standard="?",basic="?",premium="?"}: RateCard){
    return (
        <header className="flex items-center gap-[1px] sm:gap-[7px]">
            <div className="flex-1 h-12 sm:h-20 bg-[#E3E3E3] sm:border-b-[5px] border-[#A8A8A8] flex items-center justify-center">
                <div className="text-center text-[#A8A8A8] sm:text-black text-xs sm:text-lg">
                    <p className="font-black leading-6 sm:leading-auto text-lg sm:text-xl">{basic}</p>
                    <p className="text-xs sm:text-lg">BASIC</p>
                </div>
            </div>
            <div className="flex-1 h-12 sm:h-20 bg-[#E3E3E3] sm:border-b-[5px] border-[#A8A8A8] flex items-center justify-center">
                <div className="text-center text-[#A8A8A8] sm:text-black text-xs sm:text-lg">
                    <p className="font-black leading-6 sm:leading-auto text-lg">{standard}</p>
                    <p className="text-xs sm:text-lg">STANDARD</p>
                </div>
            </div>
            <div className="flex-1 h-12 sm:h-20 bg-[#E3E3E3] sm:border-b-[5px] border-[#A8A8A8] flex items-center justify-center">
                <div className="text-center text-[#A8A8A8] sm:text-black text-xs sm:text-lg">
                    <p className="font-black leading-6 sm:leading-auto text-lg">{premium}</p>
                    <p className="text-xs sm:text-lg">PREMIUM</p>
                </div>
            </div>
        </header>
    )
}