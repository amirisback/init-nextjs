import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { createNoIndexMetadata } from "@/lib/seo";
import { AuthorCard } from "./author-card";
import DemoClient from "./DemoClient";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();

  return createNoIndexMetadata({
    title: dict.demo.title,
    description: dict.demo.subtitle,
    locale,
    pathname: "/demo-encryption",
  });
}

export default async function EncryptionDemoPage() {
  const { dict } = await getCurrentDictionary();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex flex-col justify-center items-center py-8">
      {/* Switcher disiapkan tetapi default di-hide/gone sampai ada request show dari user */}
      <DemoClient dict={dict.demo} common={dict.common}>
        <AuthorCard dict={dict.author} />
      </DemoClient>
    </div>
  );
}
