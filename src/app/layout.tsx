import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Terracotta Eatery | Fresh Flavours, Local Comfort in Plattekloof',
  description: 'Discover authentic casual dining at Terracotta Eatery in Plattekloof Village, Cape Town. Enjoy quality food, easy online reservations, and convenient takeaway services.',
  keywords: ["Terracotta Eatery, Plattekloof restaurant, Cape Town dining, casual dining, online reservations, takeaway food, local restaurant, best restaurants Plattekloof, Cape Town food"],
  openGraph: {
    "title": "Terracotta Eatery | Fresh Flavours, Local Comfort in Plattekloof",
    "description": "Discover authentic casual dining at Terracotta Eatery in Plattekloof Village, Cape Town. Enjoy quality food, easy online reservations, and convenient takeaway services.",
    "url": "/",
    "siteName": "Terracotta Eatery",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/top-view-chicken-lamb-potato-kebab-served-with-sour-sauce_140725-8894.jpg",
        "alt": "Delicious food spread on a restaurant table"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Terracotta Eatery | Fresh Flavours, Local Comfort in Plattekloof",
    "description": "Discover authentic casual dining at Terracotta Eatery in Plattekloof Village, Cape Town. Enjoy quality food, easy online reservations, and convenient takeaway services.",
    "images": [
      "http://img.b2bpic.net/free-photo/top-view-chicken-lamb-potato-kebab-served-with-sour-sauce_140725-8894.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};


const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
