"use client";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f3f8ff", color: "#062e67" }}>
        <main role="alert" aria-live="assertive" style={{ maxWidth: 640, margin: "12vh auto", padding: 32, background: "white", border: "1px solid #d5e3f4", borderRadius: 16 }}>
          <p style={{ margin: "0 0 8px", color: "#0b73e0", fontWeight: 700 }}>APPLICATION ERROR</p>
          <h1 style={{ margin: "0 0 12px" }}>We could not load the application</h1>
          <p style={{ margin: "0 0 24px", lineHeight: 1.6 }}>The request could not be completed. No internal diagnostic details are displayed.</p>
          <button type="button" onClick={() => retry()} style={{ padding: "11px 18px", border: 0, borderRadius: 8, background: "#087cf0", color: "white", fontWeight: 700, cursor: "pointer" }}>Try again</button>
        </main>
      </body>
    </html>
  );
}
