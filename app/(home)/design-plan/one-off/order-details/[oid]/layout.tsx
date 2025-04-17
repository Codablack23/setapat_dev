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
      <OrderDetailsContextProvider>
          {children}
      </OrderDetailsContextProvider>
    </main>
    )
  }