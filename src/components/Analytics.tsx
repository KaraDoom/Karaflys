import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const VALID_GTM = GTM_ID && /^GTM-[A-Z0-9]+$/.test(GTM_ID) ? GTM_ID : null;

/**
 * Google Tag Manager with Consent Mode v2. Consent defaults to "denied" for
 * storage until the visitor chooses in the cookie banner. GA4 and Google Ads
 * tags are configured inside the GTM container, not in code.
 * Renders nothing until NEXT_PUBLIC_GTM_ID is set.
 */
export function AnalyticsHead() {
  if (!VALID_GTM) return null;
  return (
    <>
      <Script id="consent-default" strategy="beforeInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','url_passthrough',true);gtag('set','ads_data_redaction',true);`}
      </Script>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${VALID_GTM}');`}
      </Script>
    </>
  );
}

export function AnalyticsNoScript() {
  if (!VALID_GTM) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${VALID_GTM}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
