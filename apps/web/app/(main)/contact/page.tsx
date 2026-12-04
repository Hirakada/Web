import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hizkya Raka Priananda about digital marketing, creative content, UI/UX design, and frontend development.",
  alternates: { canonical: "https://hirakada.com/contact" },
};

export default function ContactPage() {
  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto max-w-3xl text-center">
        <h1>Contact</h1>
        <p className="mt-5 text-(--text-medium-emphasis)">
          Let&apos;s discuss digital marketing, creative content, UI/UX design,
          or frontend web development.
        </p>
        <a
          href="mailto:hizkyaraka@gmail.com"
          className="mt-8 inline-flex rounded-lg bg-(--color-primary) px-6 py-3 font-semibold text-(--color-on-primary)"
        >
          Email Hizkya
        </a>
      </div>
    </section>
  );
}
