import { Image } from "antd";

export default function ConfidentialSection(){
    return (
        <section className="bg-white md:py-11 relative z-20 h-[510px] md:h-[550px]">
        <div className="main-container">
            <div className="flex flex-col-reverse gap-10 md:flex-row w-full mt-[20px] md:mt-[59px]">
              <div className="flex-1">
                <Image preview={false} src="/images/confidential-orders.png" className="mx-auto text-center md:text-left md:mx-0" alt=""/>
              </div>
              <div className="flex-1 pt-10 md:mt-16">
                <div className="max-w-md mx-auto text-center md:text-left">
                  <h1 className="text-[28px] md:text-[42px] leading-tight py-2 text-secondary font-black">Confidential Orders</h1>
                  <p className="md:text-xl md:max-w-[350px] font-light text-secondary">This feature when enabled, prevents us from sharing the design deliverables on our platform. So your private orders are secured.</p>  
                </div>
                </div>
            </div>
        </div>
      </section>
    )
}