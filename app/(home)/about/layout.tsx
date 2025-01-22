
export const metadata = {
    title: 'Setapat | About',
    description: 'Setapat systems',
  }
  import BottomBar from '../BottomBar';
  
  
  
  export default function Layout({
    children,
  }: {
    children: React.ReactNode
  }) {
  
  
    return (
     <main>
          {children}
      <BottomBar currentTab="help"/>
     </main>
    )
  }