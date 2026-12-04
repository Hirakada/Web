export default function BlogLoading() {
  return (
    <section className="px-(--global-padding-x) py-(--section-padding-y)">
      <div className="mx-auto w-full max-w-7xl" aria-live="polite">
        <h1 className="text-display mt-6">Journal</h1>
        <p className="text-body text-muted mt-8">Loading articles...</p>
      </div>
    </section>
  );
}
