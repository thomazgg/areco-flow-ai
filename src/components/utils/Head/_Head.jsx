// File: src/components/utils/Head/_Head.jsx

import Head from "next/head";
import { useRouter } from "next/router";

import useTabTitle from "@/hooks/useTabTitle";
import { getTranslations } from "@/lib/i18n";

export default function SEO({ title, description, image, url }) {
  const router = useRouter();
  const { METADATA: META } = getTranslations(router.locale);

  const metadata = {
    title: title || META.TITLE,
    description: description || META.DESCRIPTION,
    image: image || META.IMAGE,
    imageAlt: META.IMAGE_ALT,
    url: url || META.URL,
  };

  const isProduction = process.env.NODE_ENV === "production";

  const pageTitle = isProduction
    ? metadata.title
    : `[DEV] ${metadata.title}`;

  useTabTitle(pageTitle, {
    away: router.locale === "pt" ? "Em espera" : "On hold",
  });

  return (
    <Head>
      {/* GENERAL */}
      <title>{pageTitle}</title>

      <meta name="description" content={metadata.description} />

      {/* OPEN GRAPH */}
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:image" content={metadata.image} />
      <meta property="og:image:alt" content={metadata.imageAlt} />
      <meta property="og:url" content={metadata.url} />
      <meta property="og:type" content={META.TYPE} />

      {/* TWITTER */}
      <meta name="twitter:card" content={META.TWITTER_CARD} />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={metadata.image} />
    </Head>
  );
}
