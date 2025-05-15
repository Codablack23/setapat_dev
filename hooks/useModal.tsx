import { useCallback, useState } from "react";

type VoidFunction = ()=>void;
type UseModalValue = [
    open:boolean,
    openModal:VoidFunction,
    closeModal:VoidFunction,
    toggleModal:VoidFunction,
]

export default function useModal(initValue=false){
    const [open,setOpen] = useState(initValue)

    const openModal = useCallback(()=>{setOpen(true)},[])
    const closeModal = useCallback(()=>{setOpen(false)},[])
    const toggleModal = useCallback(()=>{setOpen(prev=>!prev)},[])

    return [
        open,
        openModal,
        closeModal,
        toggleModal
    ] as UseModalValue
}