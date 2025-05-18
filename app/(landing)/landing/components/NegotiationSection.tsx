import { Image } from "antd";

export default function NegotiationSection(){
    return(
        <section className="bg-white md:py-5 relative overflow-clip z-20 h-[595px] md:h-[530px] lg:h-[595px]">
        <div className="main-container">
            <div className="flex flex-col-reverse pt-16 gap-10 md:flex-row w-full mt-9">
              <div className="flex-1">
                <Image preview={false} src="/images/rates.png" className="mx-auto text-center md:text-left md:mx-0" alt=""/>
              </div>
              <div className="flex-1 md:mt-16">
                <div className="max-w-md mx-auto text-center md:text-left">
                  <h1 className="text-[28px] md:text-[42px] py-2 text-gray-800 font-black">Rate Negotiation</h1>
                  <p className="md:text-xl md:max-w-[350px] text-secondary font-light">Our prices are fixed for One-Off Plan, but Customized Plan allows for negotiation. Designs can be re-edited  and submitted, or initial a chat via the order chat room.</p>  
                </div>
               </div>
            </div>
        </div>
      </section>
    )
}