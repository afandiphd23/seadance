import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/saas/Navbar";

const font = Outfit({ subsets: ["latin"] });
const themeInitScript = `
try {
  const theme = localStorage.getItem("seedance-theme");
  if (theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === "dark" ? "dark" : "light";
  }
} catch (_) {}
`;

export const metadata = {
  title: "Seedance v2.0 - Premium AI Generator",
  description: "The next evolution of AI video generation.",
};

export default function RootLayout({ children }) {
  const theme = process.env.NEXT_PUBLIC_THEME || 'indigo';

  return (
    <html
      lang="en"
      className="h-dvh w-full transition-colors duration-500"
      data-theme={theme}
      style={{ colorScheme: 'light' }}
      suppressHydrationWarning
    >
      <body
        className={`${font.className} h-dvh w-full flex flex-col antialiased transition-colors duration-500`}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Providers>
          <Navbar />
          <div className="flex-1 flex flex-col overflow-hidden">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
