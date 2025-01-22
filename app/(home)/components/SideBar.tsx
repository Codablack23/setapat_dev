import AboutIcon from '@/app/icons/about'
import CircleCloseIcon from '@/app/icons/close-circle'
import DesignTypesIcon from '@/app/icons/designtypes2'
import PlansPricingIcon from '@/app/icons/plans-pricing'
import RightExpandIcon from '@/app/icons/rightexpand'
import Link from 'next/link'
import React from 'react'
import { useRouter } from "next/navigation"
import ItemLink from './shared/ItemLink'


type VoidSuccessFunction = (value:string[])=>void
type HandleFileChange = (selectedFiles: FileList | null) => Promise<void>
type UseUpload = (onSuccess:VoidSuccessFunction)=>[boolean,HandleFileChange]

interface Data{
    url?:string
    [key:string]:any
}

interface UploadProps{
    open:boolean,
    closeModal:()=>void,
}


const helpLinks=[
  {id:1,
    href:"/about",
    title:"About Setapat",
    Icon: AboutIcon
  },
  {id:2,
   href:"/design-types",
   title:"Design Types",
   Icon:DesignTypesIcon
  },
  {id:3,
      href:"/plans-pricing",
      title:"Plans & Pricing",
      Icon:PlansPricingIcon
  },

]



export function SideBar(props:UploadProps){
  const router = useRouter()

  function goTo(url:string){
    router.push(url)
    props.closeModal()
  }

  return(
        <div  className= {`${props.open?"sm:-translate-x-[0%] md:-translate-x-[0%]":"translate-x-[-100%]"}  text-[#333333] fixed main-transition sm:flex items-center top-0 left-0 w-full h-full z-[10000]`}>
        <div className="relative z-[100000] flex-1 sm:ml-14 mt-6">

          <div className="max-h-[700px] max-w-[630px] pt-[72px] md:py-20 sm:py-12  h-screen bg-white sm:shadow px-4">
              <div className="flex items-center justify-between cursor-pointer h-14 sm:h-12" >
                  <p className="uppercase font-light sm:font-normal">Menu</p>
                  <button onClick={props.closeModal}>
                    <CircleCloseIcon className="md:hidden" height={20} width={20}/>
                    <CircleCloseIcon className="hidden md:inline-block" />
                  </button>
              </div>

                  <div className="mt-[14px]">
                    <ul className="">
                      {helpLinks.map(link=>(
                        <div key={link.title} onClick={()=>goTo(link.href)}>
                          <ItemLink  {...link}/>
                        </div>
                      ))}
                    </ul>
                  </div>
                  <div className="md:mt-20 gap-[14px] md:flex-col flex mt-36 " >
                    <button className="w-[50%] text-base h-12 bg-white border border-setapat-black rounded-md text-black cursor-pointer hover:shadow-md">
                      Sign in
                    </button>

                    <button className="w-[50%] text-base h-12 bg-setapat-black p-2 rounded-md text-white cursor-pointer hover:shadow-md">
                      Register
                    </button>
              </div>
          </div>
        </div>
        <div onClick={props.closeModal} className="absolute cursor-pointer top-0 left-0 w-full h-full bg-white z-[9999]"></div>
      </div>
    )
}