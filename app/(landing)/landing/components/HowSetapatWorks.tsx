import { Image } from "antd";
import Strip from "./Strip";

export default function HowSetapatWorks(){
    return(
        <section className="Bg-gray z-30 w-full relative overflow-hidden h-[1400px] md:h-[1100px]  lg:h-[970px] py-6 md:py-16">
        <div className="main-container">
        <div className="pt-7">
           <h3 className="text-3xl md:text-5xl md:text-center font-black Primarycolor">How Setapat Works</h3>
           <p className="md:text-center pt-2 text-white font-light md:text-xl">Choose a plan, select a design type and follow through the process, <br className="hidden md:block"/> then view your order and track your design, download package <br className="hidden md:block"/> exports, whooo! It’s that simple.</p>
       </div>
         
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="relative order-2 text-center lg:order-1 z-[800] -top-30 md:-top-32 lg:top-48">
           <Image preview={false} src="/images/how-it-works.png" alt=""/>
         </div>
         <div className="md:grid order-1 lg:order-2 mt-5 md:mt-10 md:grid-cols-2 mb-2 gap-6 pt-6">
           <div className="mb-6 md:mb-2">
                 <h2 className="Primarycolor font-bold text-md">ONE-OFF PLAN</h2>
                   <ol type="1" className="list-decimal text-white font-light ml-4">
                     <li>Select Design Type </li>
                       <li>Choose a design package (Basic, Standard or Premium)</li>
                       <li>Select Quick Delivery if the order is urgent, then continue </li>
                       <li>Add design details and upload images. Add {`"Resize Option"`} if necessary (Charges Apply)</li>
                       <li>Review {`"Design Order"`}</li>
                       <li>Make Payment </li>
                       <li>Order confirmation or You can make another order </li>
                       <li>View order in {`"Order Summary"`}</li>
                   </ol>
           </div>
           <div className="grid-item2 ml-4 mb-6">
                 <h2 className="Primarycolor font-bold text-md"> CUSTOMIZED PLAN</h2>
                 <ol className="list-decimal font-light text-white">
                   <li>Add design details(Design Brief) and upload images accordingly</li>
                     <li>Review {`"Design Order"`} </li>
                     <li>Submit for Billing </li>
                     <li> Billing Status and proceed to make payment </li>
                     <li>View order in {`"Order Summary"`}</li>
                 </ol>
      
           </div>
             <div className="col-span-2 mb-2">
               <h2 className="text-md font-bold text-white"> Design Types We Offer</h2>
               <p className="text-left font-light  pb-36 w-full text-white">Flyer, Poster, Invitation Card, Social Media Designs (Facebook,  Instagram, Twitter, LinkedIn, Pinterest, YouTube) Certificate, Business Card, Letterhead, Book Cover, Cover Art, Envelop, Product Label, Product Pack, Flex Banner, Web Banner, Brochure, Programme, Jotter, Newsletter, Proposal, Invoice. </p>
      
             </div>
         </div>
         
       </div>
       
        </div>
       <Strip
         title="Everyone Deserves A Share Of Quality Designs!"
         bgColorClass="bg-primary"
         textColorClass="bg-secondary"
         bottomClass="bottom-8"
       />
        </section>
    )
}