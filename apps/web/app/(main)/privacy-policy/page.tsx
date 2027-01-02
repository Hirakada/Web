import type { Metadata } from "next";

import LegalDocument from "@/components/LegalDocument";

const title = "Privacy Policy";
const description =
  "Learn how Hirakada collects, uses, and protects personal information, including website analytics, cookies, third-party services, and privacy rights.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://hirakada.com/privacy-policy",
  },
  openGraph: {
    title,
    description,
    url: "https://hirakada.com/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title={title}
      description={description}
      breadcrumbLabel="Privacy Policy"
      sections={[
        {
          id: "introduction",
          title: "Introduction",
          content: (
            <>
              <p>
                This Privacy Policy explains how Hirakada (&ldquo;Hirakada,&rdquo;
                &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) handles
                information when you visit or interact with hirakada.com. Hirakada
                is owned and operated by Hizkya Raka Priananda in the Republic of
                Indonesia.
              </p>
              <p>
                By using this website, you acknowledge this Privacy Policy. It
                applies to the website and direct email contact. It does not
                control the privacy practices of separate websites or services
                that you may visit through links on this site.
              </p>
            </>
          ),
        },
        {
          id: "information-we-collect",
          title: "Information We Collect",
          content: (
            <>
              <p>
                Hirakada does not provide user registration, accounts, newsletter
                subscriptions, or payment processing. We do not intentionally
                collect personal information through a contact form or database
                submission process.
              </p>
              <p>
                When you visit the site, Google Analytics 4 may receive technical
                and usage information such as page views, traffic sources,
                browser and device information, session information, general
                interaction events, and approximate geographic information.
              </p>
              <p>
                If you choose to contact us by email, we receive the information
                you include in that message, including your email address and
                any personal information you voluntarily provide.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-information",
          title: "How We Use Information",
          content: (
            <>
              <p>Information may be used to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Operate, maintain, and understand use of the website.</li>
                <li>Measure traffic, performance, and general usage trends.</li>
                <li>Respond to questions or requests sent by email.</li>
                <li>Improve content, navigation, reliability, and user experience.</li>
                <li>Protect the website and comply with applicable law.</li>
              </ul>
            </>
          ),
        },
        {
          id: "cookies-and-tracking",
          title: "Cookies and Tracking Technologies",
          content: (
            <>
              <h3 className="font-medium text-(--text-heading)">Google Analytics 4</h3>
              <p>
                Hirakada uses Google Analytics 4 to analyze website traffic and
                usage. It may collect page views, traffic sources, browser and
                device information, session information, and general interaction
                events. Analytics data should not be considered completely
                anonymous because Google may process identifiers and related
                technical data according to its own systems.
              </p>

              <h3 className="mt-7 font-medium text-(--text-heading)">
                Google AdSense and Future Advertising
              </h3>
              <p>
                Hirakada may introduce Google AdSense or other third-party
                advertising services in the future to support website operations
                and content development.
              </p>
              <p>
                If advertising services are implemented, Google and its
                advertising partners may use cookies and similar technologies to
                display advertisements, measure advertising performance, prevent
                repeated advertisements, and personalize advertisements based on
                previous visits to this or other websites, where permitted.
                Advertising technologies will only be activated in accordance
                with applicable privacy and consent requirements.
              </p>
              <p>
                Please note that Google AdSense is not currently an active
                advertising service on Hirakada. This section describes potential
                future advertising practices and does not indicate that Google
                advertising cookies are currently being used.
              </p>
              <p>
                Future advertising preference resources may include{" "}
                <a href="https://adssettings.google.com/">Google Ad Settings</a>,{" "}
                <a href="https://optout.aboutads.info/">Digital Advertising Alliance opt-out</a>,{" "}
                and{" "}
                <a href="https://policies.google.com/technologies/ads">
                  Google&apos;s advertising technologies policy
                </a>
                .
              </p>

              <h3 className="mt-7 font-medium text-(--text-heading)">
                Cookie Preferences and Consent
              </h3>
              <p>
                The website currently uses Google Analytics without a separate
                preference center. You can control or delete cookies through your
                browser settings and may use available privacy tools. Where
                required by law, any future advertising or optional tracking
                implementation will be activated subject to the applicable
                notice and consent requirements.
              </p>
            </>
          ),
        },
        {
          id: "third-party-services",
          title: "Third-Party Services",
          content: (
            <>
              <p>
                Hirakada uses Vercel to host and serve the website. Supabase
                infrastructure is used to support website content. Google
                Analytics 4 is used for traffic analysis. These providers may
                process technical or usage information as necessary to deliver
                their services.
              </p>
              <p>
                Each service is governed by its own terms and privacy practices.
                Hirakada does not control how a third-party provider processes
                information. No additional data processors are intentionally
                represented here.
              </p>
            </>
          ),
        },
        {
          id: "third-party-links",
          title: "Third-Party Links",
          content: (
            <p>
              The website may contain links to third-party websites and services.
              Those websites operate independently and have their own privacy
              policies and practices. Opening a link is your choice, and we
              encourage you to review the applicable policies before providing
              information.
            </p>
          ),
        },
        {
          id: "retention-and-security",
          title: "Data Retention and Security",
          content: (
            <>
              <p>
                Email information is retained for as long as reasonably necessary
                to handle the communication, maintain an appropriate record, or
                meet a legal requirement. Analytics and infrastructure providers
                retain data according to their own configured policies.
              </p>
              <p>
                Hirakada uses reasonable administrative and technical measures
                intended to protect information. No internet transmission or
                storage system is completely secure, so we cannot guarantee
                absolute security.
              </p>
            </>
          ),
        },
        {
          id: "international-transfers",
          title: "International Data Transfers",
          content: (
            <p>
              Third-party service providers may process information outside
              Indonesia. Where an international transfer occurs, applicable
              safeguards and legal requirements will depend on the provider and
              the jurisdiction involved. By using the website, you understand
              that technical information may be processed in countries where
              these providers operate.
            </p>
          ),
        },
        {
          id: "privacy-rights",
          title: "Your Privacy Rights",
          content: (
            <>
              <p>
                Subject to applicable law, you may have rights to access,
                correct, delete, restrict, or object to processing of personal
                information, request a copy of information, or withdraw consent
                where processing relies on consent.
              </p>
              <p>
                Indonesian Personal Data Protection Law (Law No. 27 of 2022)
                provides rights and protections that may apply to personal data
                processed by or on behalf of Hirakada.
              </p>
              <p>
                GDPR rights may apply where the applicable European data
                protection rules are relevant. CCPA/CPRA rights may apply where
                the relevant California requirements apply. Hirakada does not
                claim certification or complete compliance with every
                jurisdiction&apos;s law; applicability depends on the facts and
                the law.
              </p>
              <p>
                To make a privacy request, contact us using the details below.
                We may need to verify your request and may decline or limit it
                where an applicable legal exception applies.
              </p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children's Privacy",
          content: (
            <p>
              Hirakada is intended for a general audience and is not directed to
              children. We do not knowingly collect personal information from
              children through accounts or forms. If you believe a child has
              provided personal information through direct email, please contact
              us so that appropriate action can be considered.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to This Privacy Policy",
          content: (
            <p>
              We may update this Privacy Policy to reflect changes to the website,
              services, or applicable law. The effective date above will identify
              the latest revision. Continued use after an update means the revised
              policy applies to future use.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact Information",
          content: (
            <p>
              Questions or requests about this Privacy Policy can be sent to{" "}
              <a
                href="mailto:hirakda.id@gmail.com"
                className="underline underline-offset-4"
              >
                hirakda.id@gmail.com
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
