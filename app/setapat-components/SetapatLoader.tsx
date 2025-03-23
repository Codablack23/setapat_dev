import SetapatLogo from "../icons/setapat logo";

export default function SetapatLoader(){
    return (
            <div className="h-full fixed top-0 left-0 w-full z-[1000] flex items-center justify-center bg-[rgba(0,0,0,0.2)]">
              <div className="flex-1 rounded-full relative bg-[rgba(0,0,0,0.2)] flex items-center justify-center text-center h-[90px]  max-w-[90px] mx-auto">
                <SetapatLogo width={70} height={70} />
                <div className="w-full h-full absolute border-[3px] rounded-full border-gray-400"></div>
                <div className="w-full h-full absolute rotating-animation border-[3px] rounded-full border-l-primary border-t-primary"></div>
              </div>
            </div>
    )
}