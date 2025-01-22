import { v4 } from "uuid";
import { BarsProps } from "../../interfaces";

export default function AudioBars(props:BarsProps){

    const waveLength = props.waveLength ? Math.ceil(props.waveLength/20) : 100;
    const percent = props.filled ? (props.playPercent || 0) : 100;



    return (
        <div style={{width:`${percent}%`,transition:"all ease 0.8s"}} className="bg-black z-10 absolute h-full flex overflow-hidden gap-[1px] items-center">
          {
            new Array(waveLength + 1).fill("").map((item)=>{
                const key = v4();
                if(props.filled){
                    return (
                        <div className="flex items-center w-6 h-6 justify-center cursor-pointer gap-[1px]" key={key}>
                            <div className="h-3 w-[3px] bg-primary"></div>
                            <div className="h-4 w-[3px] bg-primary"></div>
                            <div className="h-6 w-[3px] bg-primary"></div>
                            <div className="h-4 w-[3px] bg-primary"></div>
                            <div className="h-3 w-[3px] bg-primary"></div>
                        </div>
                    )
                }
                return (
                    <div className="flex items-center w-6 h-6 justify-center cursor-pointer gap-[1px]" key={key}>
                        <div className="h-3 w-[3px] rounded-md bg-[#a8a8a8]"></div>
                        <div className="h-4 w-[3px] rounded-md bg-[#a8a8a8]"></div>
                        <div className="h-6 w-[3px] rounded-md bg-[#a8a8a8]"></div>
                        <div className="h-4 w-[3px] rounded-md bg-[#a8a8a8]"></div>
                        <div className="h-3 w-[3px] rounded-md bg-[#a8a8a8]"></div>
                    </div>
                )
            })
          }
        </div>
    )
}