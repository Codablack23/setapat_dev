import "bootstrap-icons/font/bootstrap-icons.css"
import StyledComponentsRegistry from '@/lib/AntdRegistry'

export const metadata = {
  title: 'Setapat',
  description: 'setapat systems',
}

import { ConfigProvider, type ThemeConfig } from 'antd'
import AuthContextProvider from './contexts/AuthContext'
import AuthSocketProvider from "./(home)/components/AuthSocketProvider"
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
           <AuthContextProvider>
              <StyledComponentsRegistry>
                <AuthSocketProvider>
                {children}
                </AuthSocketProvider>
              </StyledComponentsRegistry>
           </AuthContextProvider>
        </ConfigProvider>
      </body>
    </html>
  )
}
