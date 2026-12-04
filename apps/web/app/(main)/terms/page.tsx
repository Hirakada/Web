import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Hirakada.",
  alternates: { canonical: "https://hirakada.com/terms" },
};

export default function TermsPage() {
  return (
    <article className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto max-w-4xl">
        <h1>Terms of Service</h1>
        <p className="mt-5 text-(--text-medium-emphasis)">
          By accessing or using hirakada.com, you agree to these terms.
        </p>

        {[
          ["Website usage", "Use this website lawfully and avoid attempts to disrupt, damage, probe, or gain unauthorized access to its systems or content."],
          ["Intellectual property", "Unless otherwise stated, the website design, text, branding, graphics, and original content are owned by Hirakada and protected by applicable intellectual property laws."],
          ["Portfolio and project ownership", "Project descriptions and previews may illustrate work completed or contributed to by Hizkya Raka Priananda. Ownership and trademarks for third-party projects remain with their respective owners."],
          ["External links", "The website may link to third-party services or projects. Hirakada does not control and is not responsible for external content or practices."],
          ["Disclaimer", "Website content is provided for general information and portfolio purposes without warranties of accuracy, completeness, fitness, or availability."],
          ["Limitation of liability", "To the maximum extent permitted by law, Hirakada is not liable for indirect, incidental, or consequential losses resulting from use of the website."],
          ["Changes to terms", "These terms may be updated as the website or services evolve. Continued use after an update constitutes acceptance of the revised terms."],
        ].map(([title, text]) => (
          <section key={title} className="mt-8 items-start p-0">
            <h2>{title}</h2>
            <p className="mt-4 text-(--text-medium-emphasis)">{text}</p>
          </section>
        ))}

        <section className="mt-8 items-start p-0">
          <h2>Contact</h2>
          <p className="mt-4 text-(--text-medium-emphasis)">
            Questions about these terms can be sent to{" "}
            <a className="underline" href="mailto:hizkyaraka@gmail.com">
              hizkyaraka@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </article>
  );
}
