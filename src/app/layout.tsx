import type { Metadata } from "next";
import "animate.css";
import "./globals.css";
import { Toaster } from "sonner";
import { Footer, Navbar } from "@/components/ui";
export const metadata: Metadata = { title: "QurbaniHat — Livestock Booking Platform", description: "Book healthy Qurbani animals across Bangladesh.", icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], shortcut: "/icon.svg", apple: "/icon.svg" } };
const themeScript = `(function(){try{var t=localStorage.getItem("qurbanihat-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body><Navbar/><main className="min-h-[70vh]">{children}</main><Footer/><Toaster richColors position="top-center"/></body></html>;
}
