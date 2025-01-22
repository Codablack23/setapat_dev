import BottomBar from "../BottomBar"

export const metadata = {
    title: 'Setapat | Design Plan',
    description: 'Setapat systems',
  }
  
  
  
  export default function Layout({
    children,
  }: {
    children: React.ReactNode
  }) {
  
  
    return (
     <main className="">
          {children}
      <BottomBar currentTab="home"/>
     </main>
    )
  }