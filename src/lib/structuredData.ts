import { FAQ } from "./faq";
import { plainText } from "./richText";
import { PLAY_STORE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

/**
 * Structured data of the home page (S9), as schema.org JSON-LD. It only states
 * facts the page already shows: no rating, no review and no price beyond the
 * free download. The questions come from the list the visitor reads.
 */

export const MOBILE_APPLICATION = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  installUrl: PLAY_STORE_URL,
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Android 8.0 o superior",
  inLanguage: ["es", "en"],
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
};

export const FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es",
  mainEntity: FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: plainText(answer) },
  })),
};
