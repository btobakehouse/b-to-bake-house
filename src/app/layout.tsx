import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/shared/footer";
import Navbar from "@/shared/navbar";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	style: ["normal", "italic"],
	variable: "--font-cormorant-garamond",
	display: "swap",
});

export const metadata: Metadata = {
	title: "BtoBakehouse | Bulk Bakery Supply for Businesses",
	description:
		"Fresh bulk bakery supply for cafés, restaurants, and food businesses. Brownies, tiramisu, breads, and desserts delivered with zero kitchen work required.",

	alternates: {
		canonical: "/",
	},

	openGraph: {
		description:
			"Fresh bulk bakery supply for cafés, restaurants, and food businesses. Brownies, tiramisu, breads, and desserts delivered with zero kitchen work required.",
		url: "https://btobakehouse.com",
		siteName: "BtoBakehouse",
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "BtoBakehouse",
		description:
			"Fresh bulk bakery supply for cafés, restaurants, and food businesses. Brownies, tiramisu, breads, and desserts delivered with zero kitchen work required.",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${cormorantGaramond.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col font-sans">
				<Navbar />
				{children}
				<Footer />
				<Toaster />
			</body>
		</html>
	);
}
