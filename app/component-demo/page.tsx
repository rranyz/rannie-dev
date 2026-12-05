function ComponentDemoPage() {
  return (
    <>
      <main className="flex flex-1 flex-col font-sans">
        <div className="flex w-full flex-col px-16 py-32">
          <h1 className="mb-5">Components</h1>
          <section className="mb-5">
            <h2 className="mb-2">Buttons</h2>
            <div className="flex flex-wrap gap-5">
              <button
                type="button"
                className="rounded-4xl bg-primary px-4 py-2 text-primary-foreground"
              >
                Primary button
              </button>
              <button
                type="button"
                className="rounded-4xl bg-secondary px-4 py-2 text-primary-foreground"
              >
                Secondary button
              </button>
              <button
                type="button"
                className="rounded-4xl bg-accent px-4 py-2 text-accent-foreground"
              >
                Accent button
              </button>
            </div>
          </section>

          <section className="mb-5">
            <h2 className="mb-2">Headings</h2>
            <div className="flex flex-col gap-2">
              <span className="text-lg">The quick brown fox jumps over the lazy dog.</span>
              <span className="text-sm text-secondary italic">
                The quick brown fox jumps over the lazy dog.
              </span>
              <span className="font-bold text-secondary">
                The quick brown fox jumps over the lazy dog.
              </span>
              <span className="font-bold">The quick brown fox jumps over the lazy dog.</span>
              <span className="text-lg font-bold">
                The quick brown fox jumps over the lazy dog.
              </span>
              <span className="text-lg font-bold text-accent">
                The quick brown fox jumps over the lazy dog.
              </span>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default ComponentDemoPage;
