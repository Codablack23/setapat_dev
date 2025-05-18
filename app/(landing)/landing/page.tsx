"use client";

import Footer from "./Footer";
import AffordableSection from "./components/AffordableSection";
import AnyTimeEditSection from "./components/AnytimeEdit";
import CustomOrders from "./components/CustomOrders";
import DeliverySection from "./components/DeliverySection";
import HeroSection from "./components/Hero";
import HowSetapatWorks from "./components/HowSetapatWorks";
import NegotiationSection from "./components/NegotiationSection";
import ConfidentialSection from "./components/ConfidentialSection";
import OrdersSection from "./components/OrdersSection";
import QuickDeliverySection from "./components/QuickDelivery";
import Navbar from "./Navbar";


export default function Home() {
  return (
   <section>
     <Navbar/>
     <HeroSection/>
     <AffordableSection/>
     <QuickDeliverySection/>
     <NegotiationSection/>
     <DeliverySection/>
     <AnyTimeEditSection/>
     <CustomOrders/>
     <ConfidentialSection/>
     <OrdersSection/>
     <HowSetapatWorks/>
     <Footer shownstrip/>
   </section>
  )
}
