import { UnitsType } from "@/app/constants";
import { DateTime } from "luxon";


export const generateFullUnit = (unit: UnitsType | string) => {
  if (unit === "cm") return "Centimeter";
  if (unit === "in") return "Inch";
  if (unit === "inch") return "Inches";
  if (unit === "ft") return "Feet";
  if (unit === "px") return "Pixels";
  return "Millimeter"
}

export function checkJSON(jsonString: string) {
  try {
    return JSON.parse(jsonString)
  }
  catch (err) {
    return null
  }
}

export function parseJSON<T>(jsonString: string | undefined, defaultValue: T) {
  if (jsonString === undefined) return defaultValue
  try {
    const data: T = JSON.parse(jsonString);
    return data
  }
  catch (error) {
    return defaultValue
  }
}
export function convertByte(byte: number) {
  const kb = (byte / 1024)
  const mb = (byte / (1024 * 1024))
  const kbString = kb.toLocaleString(undefined, { maximumFractionDigits: 2 })
  const mbString = mb.toLocaleString(undefined, { maximumFractionDigits: 2 })

  if (kb < 1000) return `${kbString}KB`
  return `${mbString}MB`
}

export function getDesignPlan(plan?:string) {
  if (plan?.toLowerCase() == "premium") return "premium";
  if (plan?.toLowerCase() == "standard") return "standard";
  return "basic"
}

export function getformattedRecordingTime(recordingTime: number) {
  const formattedTime = {
    minutes: "00",
    seconds: "00",
  }
  if (recordingTime > 0) {
    const seconds = Math.floor(recordingTime / 1000)
    const secondsFormat = seconds % 60
    const minutesFormat = Math.floor(seconds / 60) % 60
    formattedTime.seconds = secondsFormat > 9 ? secondsFormat.toString() : `0${secondsFormat}`
    formattedTime.minutes = minutesFormat > 9 ? minutesFormat.toString() : `0${minutesFormat}`
  }

  return formattedTime

};

export function validateDeviceType() {
  return /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export const shareDataNative = async (shareData: Parameters<typeof navigator.canShare>[0]) => {
 try {
   const canShare = navigator.canShare(shareData)
    if (!canShare) throw new Error("Sorry unable to share this export format")
    await navigator.share(shareData)
 } catch (error) {
    return (error as Error).message ?? "Sorry unable to share this data"
 }
}

export function scrollToTopInstantly() {
  window.scrollTo(0, 0);
}

/**
 * Formats a date string into a 12-hour time format (e.g., "12:05am", "03:15pm").
 * @param dateString - The date string to format
 * @returns A formatted time string in 12-hour format with am/pm
 */
export function getFormattedTimeStamp(dateString: string): string {
  // Parse the input into a JS Date object, fallback to current time if invalid
  const jsDate = new Date(dateString);
  const luxonDate = DateTime.fromJSDate(jsDate);

  // Get the hour in 12-hour format (0 becomes 12)
  let hour = luxonDate.hour % 12;
  hour = hour === 0 ? 12 : hour;

  // Pad the hour with 0 if needed
  const paddedHour = hour < 10 ? `0${hour}` : `${hour}`;

  // Pad minutes with leading 0 if necessary
  const paddedMinute = luxonDate.minute < 10 ? `0${luxonDate.minute}` : `${luxonDate.minute}`;

  // Determine AM or PM
  const timeOfDay: "am" | "pm" = luxonDate.hour >= 12 ? "pm" : "am";

  // Construct final time string
  const messageTime = `${paddedHour}:${paddedMinute}${timeOfDay}`;

  return messageTime;
}

export function sliceString(value?:string,limit=10){
  return (value?.length ?? 0) > limit ? value?.slice(0, limit) + "..." : value
}