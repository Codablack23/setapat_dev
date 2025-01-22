"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import Link from "next/link";
import { useRef, useState } from "react";


interface StepData{
  id: number;
  details:string,
  [key:string]:any;
}
interface SliderNavigatorProps {
  currentStep:number,
  prev:()=>void,
  next:()=>void,
}

interface IndicatorProps{
  steps:StepData[],
  currentStep:number,
  selectStep:(step:number)=>()=>void,
}

interface StepCardProps{
  step:StepData,
  currentStep:number,
  stepCount:number,
}

const steps:StepData[] =[
  { id: 1, details: "Select Design Type" },
  { id: 2, details: "Choose a design package (Basic, Standard or Premium)" },
  { id: 3, details: "Select Quick Delivery if the order is urgent, then continue" },
  { id: 4, details: 'Add design details and upload images. Add "Resize Option" if necessary (Charges Apply)' },
  { id: 5, details: 'Review "Design Order"' },
  { id: 6, details: "Make Payment" },
  { id: 7, details: "Order confirmation or You can make another order" },
  { id: 8, details: 'View order in "Order Summary"' }
];




function SliderNavigator(props:SliderNavigatorProps){
  return (
    <>
    {props.currentStep + 1 > 1?(
          <button onClick={props.prev} className="absolute z-[1000] top-14 -left-6 w-8 h-8  sm:h-10 bg-primary sm:w-10 hidden md:flex items-center justify-center rounded-full card">
          <ArrowLeftIcon/>
          </button>
        ):null}
    {props.currentStep + 1 < 8?
      <button onClick={props.next} className="absolute z-[200] -right-5 top-14 w-8 h-8 sm:h-10 bg-primary sm:w-10 hidden md:flex items-center justify-center rounded-full card">
        <ArrowRightIcon/>
      </button>
      :null}
    </>
  )
}

function Indicators(props:IndicatorProps){
  const {steps,selectStep,currentStep} = props
  return (
    <div className="hidden md:flex items-center w-full my-2 gap-1 justify-center">
      {steps.map((step,index)=>(
          <div onClick={selectStep(index)} className={`cursor-pointer h-2 w-2 ${currentStep + 1 === step.id?"bg-[#333]":"border border-gray-300"} rounded-full`} key={step.id}></div>
      ))}
    </div>
  )
}

function StepCard(props:StepCardProps){
  const {currentStep,step} = props
  return (
    <div className={`relative z-0 h-[125px] sm:h-auto sm:min-h-[150px] min-w-[280px] md:min-w-[100%] md:sm-lg rounded-md p-2 pb-4 sm:p-5 ${currentStep%2 !==0?"bg-primary text-black":"bg-[#333] text-white"}`}>
      <span className="right-3 top-3 text-[10px] leading-3 md:w-12 md:h-7 sm:text-base absolute w-[30px] h-[17px] flex justify-center items-center rounded-xl sm:rounded-md bg-white text-[#333]">{currentStep + 1}/{steps.length}</span>
      <div>
        <p className="text-white font-bold uppercase sm:capitalize text-center w-24 text-base relative z-[5]">Step {currentStep + 1}</p>
        <span className={`inline-block card h-4 sm:h-6 z-[3] w-24 relative -top-4 ${currentStep%2 === 0?"bg-primary text-[#333]":"bg-black text-white"}`}></span>
      </div>
      <p className={`-mt-4 text-base leading-5 tracking-tighter sm:text-lg sm:font-light ${currentStep%2 !== 0?"text-[#333]":"text-white"}`}>{step.details}</p>
    </div>
  )
}


export default function OneOffSteps(){
    const [currentStep,setcurrentStep] = useState(0)

    function handleSetStep(step:number){
      return ()=>{
        setcurrentStep(step)
      }
    } 
    function next(){
        if(currentStep + 1 < 8){
          setcurrentStep(step=>step + 1)
        }
    }
    function prev(){
        if(currentStep + 1 > 1){
          setcurrentStep(step =>step - 1 )
        }
    }
    return (
      <div className="relative sm:mx-4">
            <SliderNavigator currentStep={currentStep} next={next} prev={prev}/>
          <div className="w-full max-w-[100vw] ">
            <div className={` w-full z-[10]`}>
                <div className="w-full hidden md:block">
                    <StepCard
                      step={steps[currentStep]}
                      currentStep={currentStep}
                      stepCount={steps.length}
                    />
                </div>
                  <div className="flex px-4 gap-[7px] overflow-x-auto md:hidden flex-nowrap">
                    {steps.map((step,index) => (
                      <StepCard
                      key={step.id}
                      step={step}
                      stepCount={steps.length}
                      currentStep={index}
                    />
                    ))}
                </div>
            </div>
            <Indicators currentStep={currentStep} steps={steps} selectStep={handleSetStep}/>
        </div>
      </div>
    )
}