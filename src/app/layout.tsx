import type { Metadata } from "next";
import { JetBrains_Mono, Silkscreen } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";

const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "vietnamese"] });
// Silkscreen has no Vietnamese diacritics: use it only for numbers and Latin labels.
const silkscreen = Silkscreen({ variable: "--font-silkscreen", subsets: ["latin"], weight: ["400", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return { title: t("title"), description: t("description") };
}

export default function RootLayout({ children, panel }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${jetbrains.variable} ${silkscreen.variable} antialiased`}>
      <body>
        <NextIntlClientProvider>
          <div className="relative mx-auto min-h-dvh w-full max-w-[430px] lg:flex lg:max-w-[1440px] lg:items-start lg:gap-4 lg:p-4">
            <Sidebar />
            {/* On wide screens the transform pins each page's fixed ActionBar to this column instead of the window. */}
            <div className="min-w-0 flex-1 lg:[transform:translateX(0)]">{children}</div>
          </div>
          {/* Add/edit/settings screens open here as a side panel (see app/@panel). */}
          {panel}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
