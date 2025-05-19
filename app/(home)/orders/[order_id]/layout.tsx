import OrderDetailContextProvider from "@/app/contexts/OrderContext"

export const metadata = {
  title: 'Setapat | Orders',
  description: 'Setapat systems',
}

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
       <OrderDetailContextProvider>
            {children}
       </OrderDetailContextProvider>
  )
}