import type { Metadata } from "next";

import LegalDocument from "@/components/LegalDocument";

const title = "Terms of Service";
const description =
  "Read the terms and conditions governing the use of Hirakada, including intellectual property, website usage, disclaimers, and applicable law.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://hirakada.com/terms-of-service",
  },
  openGraph: {
    title,
    description,
    url: "https://hirakada.com/terms-of-service",
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalDocument
      title={title}
      description={description}
      breadcrumbLabel="Terms of Service"
      sections={[
        {
          id: "acceptance",
          title: "Acceptance of Terms",
          content: (
            <p>
              By accessing or using hirakada.com, you agree to these Terms of
              Service. If you do not agree, please do not use the website.
              Additional terms may apply to separate services or external
              websites linked from Hirakada.
            </p>
          ),
        },
        {
          id: "about-hirakada",
          title: "About Hirakada",
          content: (
            <p>
              Hirakada is a personal blog and professional portfolio owned and
              operated by Hizkya Raka Priananda. It publishes articles, tutorials,
              project descriptions, and related informational content about
              technology and professional work.
            </p>
          ),
        },
        {
          id: "informational-disclaimer",
          title: "Informational Disclaimer",
          content: (
            <>
              <p>
                Articles, tutorials, and projects are provided for general
                informational and educational purposes. Content is not
                professional financial, medical, legal, investment, or other
                specialist advice.
              </p>
              <p>
                You are responsible for evaluating information and obtaining
                appropriate advice before acting on it. No outcome or result is
                guaranteed.
              </p>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual Property Rights",
          content: (
            <>
              <p>
                Original content on Hirakada belongs to Hizkya Raka Priananda
                unless otherwise stated. Third-party trademarks, logos, images,
                code, and copyrighted materials remain the property of their
                respective owners.
              </p>
              <p>
                You may share links to Hirakada content and quote reasonable
                portions with clear attribution. Republishing substantial
                original content, copying it as a substitute for the original,
                or using it commercially without permission is prohibited.
              </p>
            </>
          ),
        },
        {
          id: "acceptable-use",
          title: "Acceptable Use",
          content: (
            <>
              <p>You agree not to use the website to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Break applicable law or infringe the rights of others.</li>
                <li>Introduce malicious code or attempt to disrupt the website.</li>
                <li>Scrape, probe, or interfere with systems beyond normal use.</li>
                <li>Misrepresent content, identity, affiliation, or endorsement.</li>
                <li>Copy substantial content without permission or attribution.</li>
              </ul>
            </>
          ),
        },
        {
          id: "third-party-websites",
          title: "Third-Party Websites and Services",
          content: (
            <p>
              Third-party websites and services operate independently. Hirakada
              does not control their content, availability, terms, or privacy
              practices and is not responsible for them. Your use of a third-party
              service is governed by that service&apos;s terms.
            </p>
          ),
        },
        {
          id: "advertising-affiliate",
          title: "Advertising and Affiliate Disclosure",
          content: (
            <>
              <p>
                Hirakada may introduce third-party advertising services,
                including Google AdSense, in the future. Any advertising
                implementation will be subject to applicable privacy requirements
                and relevant disclosures. Google AdSense is not currently active
                on the website.
              </p>
              <p>
                Hirakada may include affiliate links or partner referrals. Where
                a link or referral may result in compensation, Hirakada will
                provide applicable disclosure. The presence of a link does not
                constitute an endorsement by Hirakada.
              </p>
            </>
          ),
        },
        {
          id: "portfolio-disclaimer",
          title: "Portfolio and Project Disclaimer",
          content: (
            <p>
              Portfolio descriptions may cover academic, collaborative,
              conceptual, commercial, experimental, discontinued, or personal
              projects. Project summaries do not necessarily describe current
              availability, continuing maintenance, ownership of every component,
              or a claim of completed production deployment.
            </p>
          ),
        },
        {
          id: "availability",
          title: "Website Availability",
          content: (
            <p>
              Hirakada may change, suspend, or discontinue all or part of the
              website at any time. Website availability, performance, and
              uninterrupted access are not guaranteed. We are not responsible
              for temporary outages or losses caused by circumstances beyond
              reasonable control.
            </p>
          ),
        },
        {
          id: "limitation",
          title: "Limitation of Liability",
          content: (
            <p>
              To the fullest extent permitted by applicable Indonesian law,
              Hirakada and Hizkya Raka Priananda are not liable for indirect,
              incidental, special, consequential, or punitive damages arising
              from use of or inability to use the website or reliance on its
              content. Nothing in these Terms excludes liability that cannot
              legally be excluded under applicable law.
            </p>
          ),
        },
        {
          id: "indemnification",
          title: "Indemnification",
          content: (
            <p>
              To the extent permitted by law, you agree to compensate Hirakada
              and Hizkya Raka Priananda for claims, losses, or expenses arising
              from your misuse of the website or your violation of these Terms.
              This does not apply where indemnification is prohibited by
              applicable law.
            </p>
          ),
        },
        {
          id: "privacy",
          title: "Privacy",
          content: (
            <p>
              Your use of the website is also subject to the{" "}
              <a
                href="/privacy-policy"
                className="underline underline-offset-4"
              >
                Privacy Policy
              </a>
              , which describes how information may be collected and used.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to These Terms",
          content: (
            <p>
              We may update these Terms from time to time. The effective date
              above identifies the latest revision. Continued use after a change
              constitutes acceptance of the revised Terms to the extent permitted
              by applicable law.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing Law and Jurisdiction",
          content: (
            <p>
              These Terms are governed by the laws of the Republic of Indonesia.
              Subject to mandatory law and applicable jurisdictional rules,
              disputes will be handled by the competent courts of Indonesia.
            </p>
          ),
        },
        {
          id: "severability",
          title: "Severability",
          content: (
            <p>
              If a provision is found unenforceable, it will be applied to the
              fullest extent permitted and the remaining provisions will continue
              in effect.
            </p>
          ),
        },
        {
          id: "entire-agreement",
          title: "Entire Agreement",
          content: (
            <p>
              These Terms and the linked Privacy Policy constitute the entire
              agreement concerning use of the website, except for terms that
              expressly apply to a separate third-party service.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact Information",
          content: (
            <p>
              Questions about these Terms can be sent to{" "}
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
