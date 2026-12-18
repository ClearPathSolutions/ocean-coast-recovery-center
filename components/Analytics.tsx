import Script from "next/script";

/**
 * CR-08 — GA4.
 *
 * Renders nothing unless a measurement ID is configured, so the site ships
 * safely without one and starts reporting the moment it is set. Add it in
 * Vercel → Settings → Environment Variables:
 *
 *   NEXT_PUBLIC_GA_ID   e.g. G-XXXXXXXXXX   (GA4)
 *
 * NEXT_PUBLIC_ because it is read in the browser; it is not a secret.
 * Google Tag Manager has been removed from this site. If you add a host
 * beyond Google, extend the CSP in next.config.mjs or the script will be
 * blocked.
 */
export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;

  if (!ga) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
        strategy="lazyOnload"
      />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
