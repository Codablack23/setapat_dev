import { Image } from "antd";

export default function QuickDeliverySection(){
   return (
    <section className="w-full relative py-4 md:py-8 yellow-img z-20 overflow-hidden h-[570px] md:h-[400px] lg:h-[480px]" >
    <div className="md:flex gap-10 main-container">
      <div className="flex-1">
        <div className="w-11/12 mb-4 pt-20 text-center md:pt-28 md:text-left md:max-w-[350px] mx-auto md:mx-0">
          <h1 className="text-[28px] md:text-[42px] leading-tight text-gray-900 font-black">Quick Delivery</h1>
          <p className="md:text-xl text-secondary my-2 font-light">Your design order gets delivered to you faster than the stated package delivery time at lowest additional cost.</p>
        </div>
      </div>
      <div className="flex-1">
          <Image preview={false} src="/images/quick-delivery.png" className="mr-auto md:mr-0 ml-auto"  alt=""/>
    </div>
    </div>
  </section>
   )
}