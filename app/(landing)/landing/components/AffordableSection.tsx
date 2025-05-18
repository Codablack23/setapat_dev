import { Image } from "antd";

export default function AffordableSection(){
    return(
        <section className="py-11 relative pt-44 sm:pt-[500px] md:pt-40 z-10 overflow-hidden h-[860px] sm:h-[1200px] md:h-[850px] lg:h-[900px]">
        <div className="main-container">
          <div className="w-11/12 sm:w-7/12 py-16 md:w-8/12 lg:w-6/12 mx-auto mb-4">
              <Image preview={false} src="/images/platform-for-all.png" alt="" />
            </div>
            <div className="flex flex-col-reverse gap-3 md:gap-10 md:flex-row w-full">
              <div className="flex-1" >
                <Image preview={false} src="/images/affordable-packages.png" className="mx-auto md:mx-0" alt=""/>
              </div>
              <div className="flex-1 mt-0 sm:mt-2 md:mt-12">
                <div className="max-w-md text-center md:text-left md:max-w-xs mx-auto ">
                  <h1 className="text-[28px] md:text-[42px] leading-tight text-gray-800 py-2 font-bold">Affordable <br className="hidden md:block"/> Packages</h1>
                  <p className="md:text-xl text-secondary my-1 md:my-2 font-light">Pick from our range of affordable design packages (Basic, Standard, Premium) that serves your need.</p>
                </div>
              </div>
            </div>
        </div>
      </section>
    )
}