
import "./globals.css";
import { Inter, Poppins } from "next/font/google";


export const metadata = {
  title: {
    default: "SS ",
    template: "%s | SS ",
  },
  description:
    "We craft powerful digital solutions from strategy to execution. Trusted by businesses to build impactful digital experiences.",
  keywords: [
    "consulting agency",
    "digital strategy",
    "web development",
    "business growth",
    "marketing solutions",
  ],
  authors: [{ name: "Shahab Saeed" }],
  creator: "Shahab Saeed",
  metadataBase: new URL("https://yourwebsite.com"),

  openGraph: {
    title: "SS | Consulting Agency",
    description:
      "Helping businesses grow with innovative digital solutions and strategic consulting.",
    url: "https://yourwebsite.com",
    siteName: "SS Consulting",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SS Consulting Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SS | Consulting Agency",
    description:
      "Strategic consulting and digital transformation services.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});



export default function RootLayout({children}){
  
  return (
    <html lang="en">
     <body className={`${inter.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}
