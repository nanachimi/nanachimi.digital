"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="de">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "4rem 1.5rem", textAlign: "center" }}>
        <h1>Etwas ist schiefgelaufen.</h1>
        <p>Bitte laden Sie die Seite neu oder versuchen Sie es später erneut.</p>
        <button onClick={() => reset()} style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
          Erneut versuchen
        </button>
      </body>
    </html>
  );
}
