import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Hirakada.",
  alternates: { canonical: "https://hirakada.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto max-w-4xl">
        <h1>Privacy Policy</h1>
        <p className="mt-5 text-(--text-medium-emphasis)">
          This Privacy Policy explains how Hirakada collects, uses, and protects
          information when you visit hirakada.com.
        </p>

        <section className="mt-10 items-start p-0">
          <h2>Information collected</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            We may receive basic technical information such as browser type,
            device information, approximate region, referring pages, and
            usage events when you interact with the website.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Cookies and similar technologies</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Cookies or similar technologies may be used to operate the website,
            remember preferences, measure traffic, and improve performance.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Website analytics</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            This website uses Google Analytics measurement tools to understand
            aggregate visits and website performance. Google may process usage
            information according to its own privacy terms.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Google AdSense and advertising cookies</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Google AdSense is not active until a valid publisher and ad unit
            configuration are provided. If enabled in the future, Google and
            other advertising providers may use cookies or device identifiers
            to provide, measure, and personalize or limit advertisements.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Third-party advertising technologies</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Third-party advertising partners may receive information needed to
            serve and evaluate ads. Their use is governed by their respective
            privacy policies.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>External services</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            The website uses external platforms for hosting, analytics,
            database services, portfolio content, and outbound links. These
            services process information under their own privacy practices.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Data protection and user choices</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Reasonable measures are used to protect information. You may control
            cookies through your browser, use privacy tools, or adjust applicable
            advertising and analytics choices.
          </p>
        </section>

        <section className="mt-8 items-start p-0">
          <h2>Contact</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            For privacy questions, contact{" "}
            <a className="underline" href="mailto:hizkyaraka@gmail.com">
              hizkyaraka@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </article>
  );
}
