"use client";

import {Image} from "antd"

export default function Sponsors(){
  return (
  <section className="main-container">
    <p className="my-4 leading-4 text-base md:text-2xl sm:font-bold">We design for these brands <br className="md:hidden"/> and a thousand more others.</p>
    <div className="items-center grid grid-cols-3 md:grid-cols-6 lg:grid--cols-8 gap-2 justify-center my-8 flex-wrap">
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor1.png'} alt="sponsor1" preview={false} /></div> 
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor2.png'} alt="sponsor2" preview={false}/></div>    
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor3.png'} alt="sponsor3" preview={false}/></div>    
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor4.png'} alt="sponsor4" preview={false}/></div>    
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor5.png'} alt="sponsor5" preview={false}/></div>    
     <div className="sponsor-img-container"><Image width={"100%"} src={'/images/sponsor6.png'} alt="sponsor6" preview={false}/></div>    
    </div>
  </section>
  )
  
}