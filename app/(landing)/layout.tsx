import './globals.scss'
import "bootstrap-icons/font/bootstrap-icons.css"
import StyledComponentsRegistry from '@/lib/AntdRegistry'


export const metadata = {
  title: 'Setapat WaitList',
  description: 'setapat Waitlist',
}

import { ConfigProvider, type ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    fontSize: 16,
    colorPrimary: '#FfCC00',
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
        <link rel="icon" href="/images/logo-symbol.svg" type="image/svg" />
      <body className="bg-white">
        <ConfigProvider theme={theme}>
      
        <main className="">
       
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        </main>
        </ConfigProvider>
      </body>
    </html>
  )
}
