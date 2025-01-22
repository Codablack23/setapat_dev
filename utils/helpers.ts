import { UnitsType } from "@/app/constants";


export const  generateFullUnit=(unit:UnitsType | string)=>{
    if(unit === "cm") return "Centimeter";
    if(unit === "in") return "Inch";
    if(unit === "ft") return "Feet";
    if(unit === "px") return "Pixels";
    return "Millimeter"
  }

  export function checkJSON(jsonString:string){
    try{
       return JSON.parse(jsonString)
    }
    catch(err){
     return null
    }
}

export function parseJSON<T>(jsonString:string | undefined,defaultValue:T){
  if(jsonString === undefined) return defaultValue
  try {
      const data:T = JSON.parse(jsonString);
      return data
  }
  catch (error) {
      return defaultValue
  }
}
export function convertByte(byte:number){
  const kb = (byte/1024)
  const mb = (byte/(1024*1024))
  const kbString = kb.toLocaleString(undefined,{maximumFractionDigits:2})
  const mbString = mb.toLocaleString(undefined,{maximumFractionDigits:2})
  
  if(kb < 1000) return `${kbString}KB`
  return `${mbString}MB`
}

export function getDesignPlan(plan:any){
  if(plan.toLowerCase() === "premium") return "premium";
  if(plan.toLowerCase() === "standard") return "standard";
  return "basic"
}

export function getformattedRecordingTime (recordingTime:number) {
  const formattedTime = {
    minutes:"00",
    seconds:"00",
  }
  if(recordingTime > 0){
    const seconds = Math.floor(recordingTime/1000)
    const secondsFormat = seconds  % 60
    const minutesFormat = Math.floor(seconds/60) % 60
    formattedTime.seconds = secondsFormat > 9 ? secondsFormat.toString() : `0${secondsFormat}`
    formattedTime.minutes = minutesFormat > 9 ? minutesFormat.toString() : `0${minutesFormat}`
  }

  return formattedTime

};