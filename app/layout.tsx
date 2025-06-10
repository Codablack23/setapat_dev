import "bootstrap-icons/font/bootstrap-icons.css"
import StyledComponentsRegistry from '@/lib/AntdRegistry'

export const metadata = {
  title: 'Setapat',
  description: 'setapat systems',
}

import { ConfigProvider, type ThemeConfig } from 'antd'
import AuthContextProvider from './contexts/AuthContext'
import AuthSocketProvider from "./(home)/components/AuthSocketProvider"
import { WithAppProvider } from "./contexts"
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
      <body className="text-lg bg-white">
        <ConfigProvider theme={theme}>
          <WithAppProvider>
              <AuthContextProvider>
              <StyledComponentsRegistry>
                <AuthSocketProvider>
                {children}
                <div id="portal-root" />
                </AuthSocketProvider>
              </StyledComponentsRegistry>
           </AuthContextProvider>
          </WithAppProvider>
        </ConfigProvider>
      </body>
    </html>
  )
}
