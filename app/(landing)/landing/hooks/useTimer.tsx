import { useEffect, useState } from "react"

export function useTimer(){
//     const [timeLeft,setTimeLeft] = useState(0)

//     useEffect(()=>{
//         const launch = new Date("27 october 2023")
//         const current = new Date
        
//         setInterval(()=>{
//             setTimeLeft(launch - current)
//         })
//     },[])

//     const seconds = ((((((timeLeft/(60* 60* 24 * 1000) % 1) * 24) % 1) * 60) % 1) * 60).toFixed(0)
//     const minutes = (((timeLeft/(60* 60* 24 * 1000) % 1) * 24) % 1) * 60 - (((((timeLeft/(60* 60* 24 * 1000) % 1) * 24) % 1) * 60) % 1)
//     const hours =  (timeLeft/(60* 60* 24 * 1000) % 1) * 24 - (((timeLeft/(60* 60* 24 * 1000) % 1) * 24) % 1)
//     const days = timeLeft/(60* 60* 24 * 1000) - (timeLeft/(60* 60* 24 * 1000) % 1)
    
//    return {
//         days,
//         hours,
//         minutes,
//         seconds
//     }
}