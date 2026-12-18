import type { Metadata } from "next";

export const SITE_NAME = "Delicias Elizabeth";
export const SITE_LOCALE = "es_AR";

export const DEFAULT_KEYWORDS = [
  "pastelería artesanal",
  "tortas personalizadas",
  "tortas Wilde",
  "tortas Avellaneda",
  "pastelería GBA Sur",
  "tortas CABA",
  "muffins",
  "postres",
  "Wilde",
  "Avellaneda",
  "Buenos Aires",
  "Delicias Elizabeth",
];

export const OG_IMAGE = "/og-image.png";

export const OG_IMAGES = {
  home: OG_IMAGE,
  productos: OG_IMAGE,
  presupuesto: OG_IMAGE,
  valorar: OG_IMAGE,
} as const;

export type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
};

function resolveTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  keywords = DEFAULT_KEYWORDS,
  noIndex = false,
}: PageSeoInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const resolvedTitle = resolveTitle(title);
  const pageTitle =
    normalizedPath === "/" ? { absolute: resolvedTitle } : title;

  const metadata: Metadata = {
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      title: resolvedTitle,
      description,
      url: normalizedPath,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} - logo`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image],
    },
  };

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: false,
    };
  }

  return metadata;
}
