import "bootstrap-icons/font/bootstrap-icons.css"
import "./globals.scss"

export const metadata = {
  title: 'Setapat',
  description: 'setapat systems',
}

import { ConfigProvider, type ThemeConfig } from 'antd'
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
          {children}
        </ConfigProvider>
      </body>
    </html>
  )
}
