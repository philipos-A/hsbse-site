import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { QuickFindProvider } from "@/components/quick-find";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Intro } from "@/components/intro";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "HSBSE | Harvard Society of Black Scientists and Engineers", template: "%s | HSBSE" },
  description:
    "The Harvard Society of Black Scientists and Engineers: mentorship, NSBE, and industry partners for Black STEM students at Harvard since 2005.",
};

export const viewport: Viewport = { themeColor: "#0d0c0a" };

// Runs before first paint: queue the opening sequence on the first visit of a session.
const introScript = `try{if(!sessionStorage.getItem('hsbse-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&location.pathname==='/'){document.documentElement.classList.add('intro');setTimeout(function(){var h=document.documentElement;if(h.classList.contains('intro')){h.classList.remove('intro');dispatchEvent(new Event('intro:done'))}},6000)}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${geist.variable} ${geistMono.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-[100dvh] flex-col">
        <a href="#main" className="sr-only z-[90] rounded-full bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <MotionProvider>
        <SmoothScroll>
          <QuickFindProvider>
            <Intro />
            <SiteNav />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </QuickFindProvider>
        </SmoothScroll>
        </MotionProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
