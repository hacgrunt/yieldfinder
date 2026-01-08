import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stablecoin Yield Finder | Best DeFi Yields Across All Chains",
  description: "Find the highest risk-adjusted stablecoin yields across all blockchains. Compare APY, TVL, and risk scores for USDC, USDT, DAI, and more.",
  keywords: ["stablecoin", "yield", "DeFi", "APY", "USDC", "USDT", "DAI", "crypto", "blockchain"],
  openGraph: {
    title: "Stablecoin Yield Finder",
    description: "Find the best risk-adjusted stablecoin yields across all chains",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-black">
        {children}
      </body>
    </html>
  );
}
