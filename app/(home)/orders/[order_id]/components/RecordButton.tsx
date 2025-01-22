"use client";
import MicIcon2 from "@/app/icons/mic-2";

interface Props{
    isRecording:boolean,
    start:()=>Promise<void>
    stop:()=>Promise<void>
}

export default function RecordButton(props: Props) {
    const {isRecording,start,stop} = props;

    if(isRecording){
        return (
            <button type="button" onClick={stop} className="h-8 w-8 rounded-full bg-red-600 flex items-center justify-center">
                <MicIcon2
                    width={20}
                    className="md:hidden"
                    fillColor="white"
                    height={16}
                />
                <MicIcon2
                    className="md:inline-block hidden"
                    fillColor="white"
                    height={28}
                    width={28}
                />
            </button>
        )
    }
    return (
        <button onClick={start} type="button" className="h-8 w-8 rounded-full flex items-center justify-center">
            <MicIcon2 className="md:hidden" height={20} width={16} />
            <MicIcon2
                className="md:inline-block hidden"
                height={28}
                width={28}
            />
        </button>
    )
}