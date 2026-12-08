import type { Metadata } from "next";
import { JetBrains_Mono, Silkscreen } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import "./globals.css";

const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "vietnamese"] });
// Silkscreen has no Vietnamese diacritics: use it only for numbers and Latin labels.
const silkscreen = Silkscreen({ variable: "--font-silkscreen", subsets: ["latin"], weight: ["400", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return { title: t("title"), description: t("description") };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${jetbrains.variable} ${silkscreen.variable} antialiased`}>
      <body>
        <NextIntlClientProvider>
          <div className="relative mx-auto min-h-dvh w-full max-w-[430px]">{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
