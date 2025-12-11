
export const metadata = {
  title: 'Setapat | Orders',
  description: 'Setapat systems',
}
import AuthCheck from '../components/AuthCheck';
import BottomBar from '../BottomBar';
import { Suspense } from 'react';



export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
   <main>
    <AuthCheck>
        <Suspense>
          {children}
        </Suspense>
    </AuthCheck>
    <BottomBar currentTab="orders"/>
   </main>
  )
}