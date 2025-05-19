export const metadata = {
    title: 'Setapat',
    description: 'setapat systems',
}

import { OrderDetailsContextProvider } from '../../context/OrderDetailsContext';


  export default function Layout({
    children,
  }: {
    children: React.ReactNode
  }) {

  return (
    <>
      <OrderDetailsContextProvider>
          {children}
      </OrderDetailsContextProvider>
    </>
    )
  }