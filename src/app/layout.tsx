import type { Metadata } from "next";
import {
  Archivo_Narrow,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
} from "next/font/google";
import "./globals.css";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  variable: "--font-archivo-narrow",
  weight: ["400", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "KVR Electric Ltd. | Edmonton's Trusted Residential Electricians",
  description:
    "Family-owned since 1979. KVR Electric provides panel upgrades, EV charger installs, lighting, aluminum wiring repair, and service calls across Edmonton and the capital region.",
  openGraph: {
    title: "KVR Electric Ltd.",
    description:
      "Edmonton's trusted residential electricians. 45+ years, 15,000+ homes wired.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivoNarrow.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
