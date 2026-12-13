import type { Metadata } from "next";

/**
 * "/" → "/de/". The real redirect is done at the edge (public/_redirects, 302).
 * This page is only a fallback for clients that reach the static file directly.
 */
export const metadata: Metadata = {
  title: "NanaChimi Digital",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/de/",
    languages: { de: "/de/", "x-default": "/de/" },
  },
  other: { refresh: "0; url=/de/" },
};

export default function RootRedirect() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "4rem 1.5rem", textAlign: "center" }}>
      <p>
        Weiter zur <a href="/de/">deutschen Version</a> …
      </p>
    </main>
  );
}
