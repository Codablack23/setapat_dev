/** @format */

import "./globals.scss";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import StyledComponentsRegistry from "@/lib/AntdRegistry";
import "pure-react-carousel/dist/react-carousel.es.css";

export const metadata = {
  title: "Setapat",
  description: "Design Faster and Better",
};

import { ConfigProvider, type ThemeConfig } from "antd";
import NotificationCountProvider from "./components/NotificationCountProvider";

const theme: ThemeConfig = {};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="text-lg bg-white">
        <ConfigProvider theme={theme}>
          <Navbar />
          <NotificationCountProvider>
            <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
          </NotificationCountProvider>
          <Footer />
        </ConfigProvider>
      </body>
    </html>
  );
}
