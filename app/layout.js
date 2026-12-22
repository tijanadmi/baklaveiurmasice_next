import "./globals.css";
import { CartProvider } from "../context/CartContext";
import { siteUrl } from "../lib/site";

const title = "Domaće baklave i urmašice u Beogradu";
const description =
  "Ručno pravljene baklave i urmašice po porodičnom receptu. Poručite za slavu, kao poklon ili zahvalnicu za goste, uz dostavu u Beogradu ili lično preuzimanje.";

export const metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Baklave i urmašice",
    locale: "sr_RS",
    type: "website",
    images: [
      {
        url: "/assets/img/hero/hero-naslovna1-krug.png",
        width: 1024,
        height: 1024,
        type: "image/png",
        alt: "Baklava i urmašica sa orasima na tanjiru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/img/hero/hero-naslovna1-krug.png"],
  },
  icons: {
    icon: "/assets/img/favicon.png",
    apple: "/assets/img/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="sr">
      <body suppressHydrationWarning>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
