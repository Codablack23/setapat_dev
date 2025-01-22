export const metadata = {
    title: 'Setapat',
    description: 'setapat systems',
}

import { OrderDetailsContextProvider } from '../../context/OrderDetailsContext';
import { BackHeader2 } from '@/app/(home)/components/shared/BackHeader';

  export default function Layout({
    children,
  }: {
    children: React.ReactNode
  }) {

  return (
    <main className="px-4">
      <BackHeader2
        title="One - Off PLan"
      />
      <OrderDetailsContextProvider>
          {children}
      </OrderDetailsContextProvider>
    </main>
    )
  }