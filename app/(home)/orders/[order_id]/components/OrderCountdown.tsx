import Countdown from "react-countdown"
import { number } from "yup"

interface Props{
    deliveryDate:string
}

const addZeroToDigit = (digit:number) => digit > 9?digit:`0${digit}`

export default function OrderCountDown(props: Props) {
    return(
        <header className="bg-[#333333] px-4 rounded-md sm:rounded-t-md h-12 sm:h-[51px] flex justify-between gap-8 items-center p-2 text-white uppercase font-semibold">
                  <div>
                   <div className="lg:text-3xl font-black flex gap-1 sm:gap-3">
                   {props.deliveryDate
                   ?<Countdown date={new Date(props.deliveryDate)}
                   renderer={({hours,minutes,seconds})=>(
                    <>
                    <p>{addZeroToDigit(hours)}</p>
                    <p>:</p>
                    <p>{addZeroToDigit(minutes)}</p>
                    <p>:</p>
                    <p>{addZeroToDigit(seconds)}</p>
                    </>
                   )}
                   />:
                   <>
                   <p>00</p>
                   <p>:</p>
                   <p>00</p>
                   <p>:</p>
                   <p>00</p>
                   </>
                   }
                   </div>
                  </div>
                    <div className="relative">
                        <div className="h-[18px] w-[18px] rounded -left-[7px] absolute top-[8px] rotate-45 bg-white"></div>
                        <div className="py-1 px-3 sm:px-6 h-[34px] flex items-center bg-white rounded-md">
                            <p className="uppercase font-normal text-xs sm:text-xl text-[#333333]">time to go</p>
                        </div>
                    </div>
                </header>
    )

}