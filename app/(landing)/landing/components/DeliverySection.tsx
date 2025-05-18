import { Image } from "antd";

export default function DeliverySection(){
    return(
        <section className="w-full relative md:py-20 z-20 gray-img overflow-y-hidden h-[570px]">
        <div className="md:flex main-container gap-10">
          <div className="flex-1">
            <div className="md:w-8/12 text-center md:text-left mt-16 pt-7 md:mx-0 mx-auto mb-8">
              <h1 className="text-[28px] md:text-[42px] leading-tight text-secondary py-2 font-black">Design <br className="hidden md:block"/> Delivery Time</h1>
              <p className="md:text-xl text-black font-light">Design Delivery Time helps track your order, so you <br/> know how long an order session will last.</p>
            </div>
          </div>
          <div className="flex-1">
              <Image preview={false} src="/images/delivery-time.png" className="md:mr-0 mr-auto ml-auto"  alt=""/>
          </div>
        </div>
      </section>
    )
}