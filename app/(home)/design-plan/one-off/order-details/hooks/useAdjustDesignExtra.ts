import { useState, ChangeEvent, useEffect, FormEventHandler } from "react"
import { Orientation, Data } from "../../interfaces"
import { convertDimensions } from "../../lib/utils"


export interface AdjustDesignExtraProps{
    designExtra:Data,
    updateDesignExtra:(designExtra:Data)=>void,
    closeModal:()=>void
    next:()=>void
}
type setStateHandler = (value:string)=>void

export default function useAdjustDesign(props:AdjustDesignExtraProps) {

    const [height,setHeight] = useState(props.designExtra?.width ?? "0")
    const [orientation,setOrientation] = useState<Orientation>("portrait")
    const [heightEditable,setHeightEditable] = useState(false)
    const [widthEditable,setWidthEditable] = useState(false)
    const [width,setWidth] = useState(props.designExtra?.height?? "0")
    const [unit,setUnit] = useState("ft")

    const handleSelect=(value:string,option?:Data)=>{
        setUnit(value)
    }
    const editHeight=()=>{
        setHeightEditable(prev=>!prev)
    }
    const editWidth=()=>{
        setWidthEditable(prev=>!prev)
    }
    const handleInput=(setState:setStateHandler)=>{
        return (e:ChangeEvent<HTMLInputElement>)=>{
            setState(e.target.value)
        }
    }
    const changeOrientation=(value:Orientation)=>{
        return()=>{
            setOrientation(value)
        }
    }
    const handleSubmit:FormEventHandler<HTMLFormElement>=(e)=>{
        e.preventDefault()
        props.updateDesignExtra({
            ...props.designExtra,
            height:orientation === "landscape"?convertDimensions(width,unit) :convertDimensions(height,unit),
            width: orientation === "portrait"?convertDimensions(width,unit):convertDimensions(height,unit),
            orientation,
            unit
        })
        props.next()

    }

    useEffect(()=>{
        setWidth(props.designExtra.width)
        setHeight(props.designExtra.height)
        setUnit(props.designExtra.baseUnit)
     },[props.designExtra])

    //  useEffect(()=>{
    //     if(width > height){
    //         setOrientation("landscape")
    //     }else{
    //         setOrientation("portrait")
    //     }
    //  },[width,height])

    return{
        width,
        height,
        orientation,
        unit,
        heightEditable,
        widthEditable,
        handleSelect,
        handleSubmit,
        changeOrientation,
        handleInput,
        editHeight,
        editWidth,
        setWidth,
        setHeight,
    }
}