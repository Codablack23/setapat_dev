"use client"
import { Oval } from 'react-loader-spinner'

interface Props{
  height?:string | number,
  clasName?:string,
  width?:string | number,
}

const Spinner = (props:Props) => {
  return (
    <div className={props.clasName}>
    <Oval
        visible={true}
        height={props.height || "30"}
        width={props.width || "30"}
        color="#333333"
        strokeWidth= "4"
        secondaryColor= "#E3E3E3"
        ariaLabel="oval-loading"
        wrapperStyle={{}}
        wrapperClass=""
    />
    </div>
  )
}

export default Spinner