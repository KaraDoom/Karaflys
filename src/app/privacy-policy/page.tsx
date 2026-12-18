import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Karaflys collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 18, 2026">
      <p>
        This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information
        collected through {site.url.replace("https://", "")} and when you contact us by phone or email.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry details you provide:</strong> your name, phone number, email address, the service you&apos;re
          interested in, destination, travel dates, number of travelers and any notes you add.
        </li>
        <li>
          <strong>How you found us:</strong> the page you first landed on, the referring website and campaign
          parameters in the link you followed (such as UTM tags or ad click identifiers).
        </li>
        <li>
          <strong>Usage information:</strong> if you accept analytics and advertising cookies, information about how
          you use the site, collected through Google Tag Manager, Google Analytics and Google Ads.
        </li>
      </ul>
      <p>
        Our website forms are not designed for payment card numbers, passport numbers or other sensitive identifiers.
        Please do not submit them through the website.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and help plan and book your travel.</li>
        <li>To understand which pages and advertising campaigns bring us enquiries, so we can improve them.</li>
        <li>To protect the website against spam and abuse.</li>
        <li>To meet legal, accounting and regulatory obligations.</li>
      </ul>

      <h2>Sharing your information</h2>
      <p>We do not sell your personal information. We share it only as needed with:</p>
      <ul>
        <li>
          Travel suppliers such as cruise lines, airlines and hotels, when you ask us to check availability or make a
          booking.
        </li>
        <li>
          Service providers that help us run the website and handle enquiries, such as website hosting, email
          delivery, database and analytics providers, under their own privacy and security commitments.
        </li>
        <li>Authorities, where required by law.</li>
      </ul>

      <h2>Cookies and your choices</h2>
      <p>
        When you first visit, we ask whether you accept analytics and advertising cookies. If you decline, those
        cookies are not set. You can change your choice at any time using the &ldquo;Cookie settings&rdquo; link in the
        site footer.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We keep enquiry information for as long as needed to respond to you and manage any resulting booking, and as
        required for legal and accounting purposes, then delete or anonymize it.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your state of residence, you may have rights to know what personal information we hold about you,
        to request a copy, to correct it, to have it deleted, and to opt out of certain uses, including targeted
        advertising. To make a request, email{" "}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>
        . We will not discriminate against you for exercising these rights.
      </p>

      <h2>Children</h2>
      <p>This website is not directed to children under 13, and we do not knowingly collect their information.</p>

      <h2>Contact us</h2>
      <p>
        Questions about this policy: email{" "}
        <a href={`mailto:${site.email}`} className="underline">
          {site.email}
        </a>{" "}
        or call {site.phoneDisplay}.
      </p>
    </LegalPage>
  );
}
