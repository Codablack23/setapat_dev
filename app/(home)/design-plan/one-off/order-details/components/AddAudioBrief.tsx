"use client";
import MicIcon2 from "@/app/icons/mic-2";

interface Props{
    isRecording:boolean,
    start:()=>void
    stop:()=>void
}

export default function AddAudioBrief(props: Props) {
    const {isRecording,start,stop} = props;

    if(isRecording){
        return (
            <button onClick={stop} className="flex items-center justify-center bg-red-600 rounded-full h-9 w-9">
                <MicIcon2
                    width={24}
                    fillColor="white"
                    height={24}
                />
            </button>
        )
    }
    return (
        <button disabled onClick={start} className="inline-flex items-center justify-center h-12 w-9 disabled:cursor-not-allowed">
            <MicIcon2
                width={24}
                height={24}
                fillColor="#A8A8A8"
            />
        </button>
    )
}