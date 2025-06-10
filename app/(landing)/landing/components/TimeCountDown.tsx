"use client";

import { useState, useEffect } from "react"
import Countdown from "react-countdown"

export default function TimeCountDown(){
    const [isShown,setShown] = useState(false)
    useEffect(()=>{
        setShown(true)
    },[])

    const date  = new Date("31 March 2025")

    return isShown?
           ( <Countdown
            date={date.toDateString()}
            renderer={({days,hours,minutes,seconds})=>(
                <div className="font-bold text-red-600">
                    <p>{days}days: {minutes}min: {seconds}seconds</p>
                {/* <p><span className="days">{days}</span>days: </p>
                <p><span className="hours">{hours}</span> hours</p> 
                <p><span className="minutes">{minutes}</span> mins :</p> 
                <p><span className="seconds">{seconds}</span> sec</p> */}
            </div>
            )}
            />)
        :null
}