export default function ArticleLoading() {
  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto w-full max-w-4xl" aria-live="polite">
        <p className="text-(--text-medium-emphasis)">Loading article...</p>
      </div>
    </section>
  );
}
