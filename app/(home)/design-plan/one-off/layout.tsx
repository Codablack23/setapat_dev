export const metadata = {
    title: 'Setapat',
    description: 'setapat systems',
  }

  export default function Layout({
    children,
  }: {
    children: React.ReactNode
  }) {
  
  
    return (
     <main>
        {children}
     </main>
    )
  }