import CheckedIconFilled from "@/app/icons/checked"
import UnCheckedIcon from "@/app/icons/unchecked"

interface SetapatCheckBoxProps{
    checked: boolean,
    onClick:()=>void,
    disabled?:boolean,
    fillColor?:string,
    checkColor?:string,
  }

export default function SetapatCheckBox(props: SetapatCheckBoxProps) {
    const {checked, onClick} = props
    return (
      <>
      <button disabled={props.disabled} type="button" onClick={onClick} className={`h-[18px] w-[18px]  flex items-center justify-center md:hidden`}>
          {checked
          ?<CheckedIconFilled height={"18px"} width={"18px"}/>
          :<UnCheckedIcon height={"18px"} width={"18px"}/>
          }
      </button>
      <button disabled={props.disabled} type="button" onClick={onClick} className={`h-[24px] w-[24px] hidden md:flex items-center justify-center`}>
          {checked
          ?<CheckedIconFilled height={"24px"} width={"24px"} fillColor={props.fillColor}/>
          :<UnCheckedIcon height={"24px"} width={"24px"} fillColor={props.checkColor}/>
          }
      </button>
      </>
    )
  }