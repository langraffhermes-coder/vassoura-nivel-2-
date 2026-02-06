import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"
import { Protection } from "@/components/protection"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Vassoura de Chão Inteligente Sem Fio 2 em 1 | Limpeza Eficiente e Silenciosa",
  description:
    "Vassoura de chão inteligente 2 em 1 com sucção potente de 20.000 rpm, silenciosa e recarregável via USB. Limpeza prática para casa e escritório.",
  generator: "v0.app",
  keywords: [
    "vassoura de chão inteligente",
    "vassoura sem fio",
    "vassoura 2 em 1",
    "vassoura portátil",
    "limpeza eficiente",
  ],
  icons: {
    icon: [{ url: "/icon.png" }],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-xcod-sck
          data-utmify-prevent-subids
          async
          defer
        />
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '25456940163927037');
            fbq('init', '1346096500680229');
            fbq('init', '2684432355228543');
            fbq('track', 'PageView');`}
        </Script>
      </head>
      <body className="font-sans antialiased">
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=25456940163927037&ev=PageView&noscript=1" /><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1346096500680229&ev=PageView&noscript=1" /><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=2684432355228543&ev=PageView&noscript=1" />',
          }}
        />
        <Protection />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
