
export const metadata = {
  title: 'Setapat | Orders',
  description: 'Setapat systems',
}
import AuthCheck from '../components/AuthCheck';
import BottomBar from '../BottomBar';



export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
   <main>
    <AuthCheck>
        {children}
    </AuthCheck>
    <BottomBar currentTab="orders"/>
   </main>
  )
}