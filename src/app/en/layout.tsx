import { IntlFooter, IntlHeader } from "@/components/layout/IntlChrome";

/** The root layout renders <html lang="de">; scripts/set-html-lang.mjs fixes it in the build output. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en">
      <IntlHeader locale="en" />
      <main className="min-h-screen">{children}</main>
      <IntlFooter locale="en" />
    </div>
  );
}
