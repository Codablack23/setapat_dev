import { Image } from "antd";

export default function OrdersSection(){
    return(
        <section className="relative z-20 py-8 overflow-hidden gray-img sm:h-[550px] h-[610px] md:h-[500px]">
        <div className="main-container" >
          <div className="md:flex gap-6 ">
            <div className="flex-1 pt-10 text-center mb-10 md:text-left" >
                <div className="max-w-md md:mt-24 mx-auto md:mx-0">
                  <h1 className="text-[28px] md:text-[42px] leading-tight md:text-5xl font-black mb-5 text-secondary">Say Byebye To Losing Your Designs</h1>
                  <p className="md:text-xl font-light text-secondary md:w-9/12">We offer a lifetime access to your design files, which makes it easier for you to come back to your designs anytime you need. </p>
                </div>
            </div>
            <div className="flex-1 hidden md:block">
              <Image src="/images/losing-designs.png" preview={false} width={"100%"} className=" mx-auto md:w-full" alt=""/>
            </div> 
            <div className="flex-1 block md:hidden">
              <Image src="/images/losing-designs-sm.png" preview={false} width={"100%"} className="block md:hidden mx-auto md:w-full" alt=""/>
            </div>
          </div>
        </div>
      </section>
    )
}