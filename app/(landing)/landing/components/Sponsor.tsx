"use client";

import {Image} from "antd"

export default function Sponsors(){
  return (
  <section className="main-container">
    <p className="text-gray-700 font-semibold my-3 text-2xl">We design for these brands, and a thousand more others.</p>
    <div className="flex items-center justify-center my-8 flex-wrap">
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