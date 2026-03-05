import { useState, ChangeEvent, useEffect, FormEventHandler } from "react"
import { Orientation, Data } from "../../interfaces"
import { convertDimensions, convertDimensionsByBase } from '../../lib/utils';
import { ResizeExtra, ResizeExtraItem } from "@/lib/interfaces";
import { message } from "antd";


export interface AdjustDesignExtraProps {
    designExtra: ResizeExtraItem | null,
    updateDesignExtra: (designExtra: ResizeExtraItem) => void,
    closeModal: () => void
    next: () => void
}

export default function useAdjustDesign(props: AdjustDesignExtraProps) {

    const [height, setHeight] = useState(props.designExtra?.width ?? "0")
    const [orientation, setOrientation] = useState<Orientation>("portrait")
    const [heightEditable, setHeightEditable] = useState(false)
    const [widthEditable, setWidthEditable] = useState(false)
    const [width, setWidth] = useState(props.designExtra?.height ?? "0")
    const [unit, setUnit] = useState("ft")
    

    const handleSelect = (value: string) => {

        console.log(value)

        setWidth((prev: any) => convertDimensionsByBase(prev, value, unit))
        setHeight((prev: any) => convertDimensionsByBase(prev, value, unit))
        setUnit(value)
    }
    const editHeight = () => {
        setHeightEditable(prev => !prev)
    }
    const editWidth = () => {
        setWidthEditable(prev => !prev)
    }
    const handleInput = (dimension: "width" | "height") => {
        return (e: ChangeEvent<HTMLInputElement>) => {

            if (dimension === "width") {

                const convertedWidth = parseFloat(e.target.value)
                const convertedHeight = parseFloat(width.toString())

                setWidth(e.target.value)
                setOrientation(convertedWidth > convertedHeight ? "landscape" : "portrait")
                return;
            }
            const convertedHeight = parseFloat(e.target.value)
            const convertedWidth = parseFloat(width.toString())

            setHeight(e.target.value)
            setOrientation(convertedWidth > convertedHeight ? "landscape" : "portrait")
            return;

            // setState(e.target.value)
        }
    }
    const changeOrientation = (value: Orientation) => {
        return () => {
            const currentWidth = parseFloat(width.toString());
            const currentHeight = parseFloat(height.toString());

            const isPortrait = currentHeight > currentWidth;
            const isLandscape = currentWidth > currentHeight;

            // If orientation is switching, and current layout doesn't match the target
            if (value === "landscape" && isPortrait) {
                setWidth(height);
                setHeight(width);
                setOrientation("landscape");
                return;
            }
            if (value === "portrait" && isLandscape) {
                setWidth(height);
                setHeight(width);
                setOrientation("portrait");
                return;
            }
            // No change needed if already in correct orientation
            setOrientation(value)
        };
    };
    const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault()


        if(!width || parseFloat(width.toString()) < 1){
            message.error("Please add a valid width")
            return;
        }
        if(!height || parseFloat(height.toString()) < 1){
            message.error("Please add a valid height")
            return;
        }
    

        if (props.designExtra) {
            props.updateDesignExtra({
                ...props.designExtra,
                height: parseFloat(convertDimensionsByBase(height.toString(), unit, unit)),
                width: parseFloat(convertDimensionsByBase(width.toString(), unit, unit)),
                unit
            })
            props.next()

        }

    }

    useEffect(() => {

        if (props.designExtra) {
            const currentWidth = parseFloat(props?.designExtra?.width.toString());
            const currentHeight = parseFloat(props.designExtra?.height.toString());

            const isPortrait = currentHeight > currentWidth;

            setWidth(props.designExtra?.width)
            setHeight(props.designExtra?.height)
            setUnit(props.designExtra?.unit)
            setOrientation(isPortrait ? "portrait" : "landscape")
        }

    }, [props.designExtra])

    //  useEffect(()=>{
    //     if(width > height){
    //         setOrientation("landscape")
    //     }else{
    //         setOrientation("portrait")
    //     }
    //  },[width,height])

    return {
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