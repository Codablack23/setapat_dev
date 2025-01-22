import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { Image } from "antd";
import OneOffSteps from "./components/OneOffSteps";
import SkipContainer from "./components/SkipContainer";
import BannerImageContainer from "./components/BannerImageContainer";


export default function Page(){
    return (
        <div className="main-container min-h-screen">
            <header className="px-4">
                  <BackHeader2
                    title="one - off plan"
                  />
            </header>
            <div className="sm:max-w-4xl mx-auto">
                <div className="mb-4 text-center">
                    <p className="text-xl leading-5 sm:text-2xl font-normal md:text-4xl">Welcome to <br className="sm:hidden" /> <span className="font-black ">One-Off Plan</span> </p>
                    <p className="text-sm leading-[15px] mt-[18px] sm:text-base md:text-4xl max-w-[200px] mx-auto md:max-w-[100%] sm:font-light sm:leading-[1.0] sm:mt-2">Let&apos;s help you get started with steps on how to use this plan</p>
                </div>
                <div className="md:grid  md:grid-cols-2 gap-4">
                  <div>
                    <BannerImageContainer/>
                  </div>
                  <div className="md:mt-8">
                    <OneOffSteps/>
                    <SkipContainer/>
                  </div>
                </div>
              {/*
                <div className="grid md:grid-cols-2 gap-16 sm:my-6">
                
                <div>
                    <div className="w-full md:w-[90%] sm:ml-auto">
                        <OneOffSteps/>
                    </div>
                </div>
                </div>
          </div> */}
          </div>
        </div>
    )
}