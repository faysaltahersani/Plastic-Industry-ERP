"use client";

export default function ApplicationError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="main-content" id="main-content">
      <section className="company-form-panel" role="alert" aria-live="assertive">
        <div className="page-heading">
          <p className="breadcrumb">APPLICATION ERROR</p>
          <h1>We could not load this page</h1>
          <p>The request could not be completed. No internal diagnostic details are displayed.</p>
        </div>
        <button type="button" className="primary-button" onClick={() => retry()}>Try again</button>
      </section>
    </main>
  );
}
