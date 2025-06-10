import { Image } from "antd";

export default function CustomOrders(){
    return (
        <section className="w-full relative md:py-20 z-20 yellow-img  overflow-y-hidden h-[530px] md:h-[530px]">
        <div className="md:flex main-container">
          <div className="flex-1">
            <div className="md:w-8/12 text-center pt-16 md:pt-6 md:text-left mt-10 md:mt-0 md:mx-0 mx-auto mb-8">
              <h1 className="text-[28px] md:text-[42px] leading-tight text-secondary py-2 font-black">Custom <br className="hidden md:block"/> Design Orders</h1>
              <p className="md:text-xl font-light text-secondary">This allows you submit multiple design orders at once according to your project needs. This plan  is project specific.</p>
            </div>
          </div>
          <div className="flex-1 -mt-8">
              <Image preview={false} src="/images/custom-order.png" className="md:mr-0 mr-auto ml-auto"  alt=""/>
          </div>
        </div>
      </section>
    )
}