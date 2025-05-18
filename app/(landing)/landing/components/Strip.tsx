interface Strip{
    title:string,
    bgColorClass:string,
    textColorClass:string,
    bottomClass?:string,
    zIndexClass?:string
	transformClass?:string,
	textSize?:"sm"|"md"|"lg"|"xl"
	fast?:boolean
}

export default function Strip(props:Strip){
    const getTextSize=(size:string|undefined)=>{
	  if(size === "sm") return "min-w-[100px]";
	  if(size === "md") return "min-w-[200px]";
	  if(size === "lg") return "min-w-[300px]";
	  if(size === "sm") return "min-w-[600px]";
	   return "min-w-[300px]";
	}
    return (
     <div className={`absolute w-full ${props.transformClass} ${props.bgColorClass?props.bottomClass:"bottom-10"} overflow-hidden`}>
        <div className={`${props.bgColorClass}   ${props.textColorClass} ${props.zIndexClass} relative p-2 flex overflow-hidden gap-0 flex-nowrap`}>
          {new Array(14).fill("").map((marq,i)=>(
            <p key={`strip-text-${props.title}-${props.bgColorClass}-${props.textColorClass}-${i}`} className={`${i+1%2 !== 0?"font-black":"font-light"} text-[12px] ${props.fast?"marquee-fast":"marquee"} ${getTextSize(props.textSize)}`}>{props.title}</p>
          ))}
        </div>
      </div> 
    )
}