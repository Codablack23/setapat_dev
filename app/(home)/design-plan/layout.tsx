/** @format */

import BottomBar from "../BottomBar";
import Footer from "../Footer";

export const metadata = {
	title: "Setapat | Design Plan",
	description: "Setapat systems",
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<main>
			{children}
			<BottomBar currentTab="home" />
		</main>
	);
}
