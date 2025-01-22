import { getformattedRecordingTime } from "@/utils/helpers";
import { useEffect, useMemo, useRef, useState } from "react";
import { BriefAttachmentItemProps } from "../../interfaces";
import AudioBars from "./AudioBars";
import CircleCloseIcon from "@/app/icons/close-circle";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function AudioBrief(props:BriefAttachmentItemProps){
    const [waveLength,setWaveLength] = useState(100);
    const [currentTime,setCurrentTime] = useState<number>(0);
    const [isPlaying,setIsPlaying] = useState(false);
    const {item} = props;
    const audioRef = useRef<HTMLAudioElement>(null)
    const barContainerRef = useRef<HTMLDivElement>(null)

    const containerWaveLength = useMemo(() =>(barContainerRef.current?.offsetWidth as number),[] )

    const handlePlay = ()=>{
        if(audioRef.current?.paused) {
            audioRef.current.play();
            setIsPlaying(true);
            return;
        }
        audioRef.current?.pause();
        setIsPlaying(true);
    }
    const {minutes,seconds} = getformattedRecordingTime(currentTime)
    const playPercent = currentTime/(item.audioLength as number) * 100

    useEffect(()=>{
        window.addEventListener("resize",(e)=>{
            setWaveLength(barContainerRef.current?.offsetWidth as number)
        })
        setWaveLength(containerWaveLength)
    },[containerWaveLength])

    useEffect(()=>{
        if(isPlaying){
            const audioPlayingInterval = setInterval(()=>{
                if(audioRef.current?.currentTime){
                    setCurrentTime(audioRef.current?.currentTime * 1000)
                }
            },1000)
            return ()=>clearInterval(audioPlayingInterval)
        }
    },[isPlaying,item.audioLength])


    return (
        <div className="p-2 gap-4 h-[74px] my-[7px] bg-black rounded-md">
            <div className="min-h-[36px] flex items-center gap-2">
                <button onClick={handlePlay} className="h-9 w-6 items-center justify-center">
                    {
                        audioRef.current?.paused
                        ?<i className="bi bi-play-fill text-xl text-[#A8A8A8]"></i>
                        :<i className="bi bi-pause-fill text-xl text-[#A8A8A8]"></i>
                    }
                </button>
                <div className="flex-1">
                    <div ref={barContainerRef} className="bg-[#A8A8A8] overflow-x-hidden relative h-[36px]">
                        <AudioBars waveLength={waveLength}/>
                        <AudioBars waveLength={waveLength} filled playPercent={playPercent}/>
                    </div>
                    <audio ref={audioRef} src={item.fileURL} />
                </div>
                <DeleteAttachmentButton id={props.id}/>
            </div>
            <p className="text-white text-[10px] font-light md:text-lg">{minutes}:{seconds}</p>
        </div>
    )
}