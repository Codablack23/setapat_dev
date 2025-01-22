"use client";
import MicIcon2 from "@/app/icons/mic-2";

interface Props{
    isRecording:boolean,
    start:()=>Promise<void>
    stop:()=>Promise<void>
}

export default function AddAudioBrief(props: Props) {
    const {isRecording,start,stop} = props;

    if(isRecording){
        return (
            <button onClick={stop} className="h-9 w-9 rounded-full bg-red-600 flex items-center justify-center">
                <MicIcon2
                    width={24}
                    fillColor="white"
                    height={24}
                />
            </button>
        )
    }
    return (
        <button onClick={start} className="h-12 w-9 inline-flex items-center justify-center">
            <MicIcon2
                width={24}
                height={24}
            />
        </button>
    )
}