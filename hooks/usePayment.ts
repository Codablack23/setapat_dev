import { flutterWaveConfig } from "@/utils/flutterwave-config"
import { useFlutterwave } from "flutterwave-react-v3"
import { FlutterWaveResponse } from "flutterwave-react-v3/dist/types"

interface Data{
    [key:string]:any
}

interface UsePayment{
    onClose:()=>void
    callBack:(response:FlutterWaveResponse)=>Promise<void>,
    orderID:string,
    amount:number,
    userDetails:{
        email:string,
        name:string
    }
}

export default function usePayment({amount,userDetails,onClose,orderID,callBack}:UsePayment){
    const config = {
        public_key: flutterWaveConfig.public_key as string,
        tx_ref: Date.now().toString(),
        amount,
        currency: 'NGN',
        payment_options: 'card,mobilemoney,ussd',
        customer: {
          email: userDetails.email,
           phone_number: '070********',
          name: userDetails.name
        },
        customizations: {
          title: 'my Payment Title',
          description: `Payment for order ${orderID}`,
          logo: "/icons/logo.svg"
        }
    }
    const handleFlutterPayment = useFlutterwave(config);

    return ()=>{
        handleFlutterPayment({callback:callBack,onClose})
    }
}