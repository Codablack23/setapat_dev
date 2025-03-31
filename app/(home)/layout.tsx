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
import AuthContextProvider from "../contexts/AuthContext";
import OrdersContextProvider from "../contexts/OrdersContext";
import DesignSamplesContextProvider from "../contexts/DesignSamplesContext";
import FavouriteContextProvider from "../contexts/favourite/FavouriteContextProvider";
import SidebarContextProvider from "../contexts/SidebarContext";
import DownloadsContextProvider from "../contexts/DownloadsContext";

const theme: ThemeConfig = {};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className="bg-white text-lg">
				<ConfigProvider theme={theme}>
					   <DownloadsContextProvider>
					   <FavouriteContextProvider>
							<DesignSamplesContextProvider>
								<OrdersContextProvider>
									<SidebarContextProvider>
										<Navbar />
										<main className="main-container mb-[14px] lg:px-0">
											<StyledComponentsRegistry>
												{children}
											</StyledComponentsRegistry>
										</main>
										<Footer />
									</SidebarContextProvider>
								</OrdersContextProvider>
							</DesignSamplesContextProvider>
						</FavouriteContextProvider>
					   </DownloadsContextProvider>
				</ConfigProvider>
			</body>
		</html>
	);
}
