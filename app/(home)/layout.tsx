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
import { WithAppProvider } from "../contexts";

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
					<WithAppProvider>
						<Navbar />
						<main className="main-container mb-[14px] lg:px-0">
							<StyledComponentsRegistry>
								{children}
							</StyledComponentsRegistry>
						</main>
						<Footer />
					</WithAppProvider>
				</ConfigProvider>
			</body>
		</html>
	);
}
