import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getWebsiteSettings } from "@/lib/db";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings?.org_name || "DYFI - Democratic Youth Federation of India",
    description: settings?.tagline || "Organizing Youth for Democracy, Equality, and Social Progress.",
    openGraph: {
      title: settings?.org_name || "DYFI - Democratic Youth Federation of India",
      description: settings?.tagline || "Organizing Youth for Democracy, Equality, and Social Progress.",
      images: [{ url: "/logo.png" }],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getWebsiteSettings();

  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-on-background transition-colors duration-300">
        <Providers>
          <Header orgName={settings.org_name} />
          <main className="flex-grow pt-16">
            {children}
          </main>
          <Footer
            orgName={settings.org_name}
            address={settings.office_address}
            phone={settings.phone_number}
            email={settings.email_address}
            fbUrl={settings.facebook_url}
            twitterUrl={settings.twitter_url}
            instaUrl={settings.instagram_url}
            ytUrl={settings.youtube_url}
          />
        </Providers>
      </body>
    </html>
  );
}
