import './globals.scss'
import "bootstrap-icons/font/bootstrap-icons.css"
import Footer from './Footer'
import StyledComponentsRegistry from '@/lib/AntdRegistry'

export const metadata = {
  title: 'Setapat',
  description: 'setapat systems',
}

import { ConfigProvider, type ThemeConfig } from 'antd'
import Navbar from './Navbar'
import AuthContextProvider from '../contexts/AuthContext'
const theme: ThemeConfig = {
  token: {
    fontSize: 16,
    colorPrimary: '#ffcc00',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
    <html lang="en">
      <body className="bg-white text-lg">
        <ConfigProvider theme={theme}>
           <Navbar/>
           <AuthContextProvider>
            <main className="main-container mb-20 mt-6">
              <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
              </main>
           </AuthContextProvider>
        </ConfigProvider>
      </body>
    </html>
  )
}
