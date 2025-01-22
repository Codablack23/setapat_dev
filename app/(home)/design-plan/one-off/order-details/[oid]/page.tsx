"use client"
import { ReactNode, useContext } from "react";
import OrderDetailLoader from "../components/Loader";
import AuthCheck from "@/app/(home)/components/AuthCheck"
import NotFound from "../components/NotFound";
import CurrentStep from "./CurrentStep";
import StepHeader from "./StepHeader";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";


interface PageLoaderProps{
  loading: boolean;
  children?:ReactNode
}

function PageLoader(props:PageLoaderProps){
  const { loading, children } = props;
  if(loading) return <OrderDetailLoader/>
  return children;
}


export default  function Page() {
  const {loading,orderDetail} = useContext(OrderDetailsContext)

    return (
      <AuthCheck Loader={<OrderDetailLoader/>}>
        <section>
            <PageLoader loading={loading || orderDetail === null}>
                <StepHeader/>
                <CurrentStep/>
            </PageLoader>
          </section>
      </AuthCheck>
    )
}

