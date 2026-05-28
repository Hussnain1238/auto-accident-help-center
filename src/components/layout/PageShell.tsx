import Footer from "./Footer";
import Header from "./Header";

/**
 * Standard interior-page chrome. Pushes the main content down by the
 * header's height so the body never sits under the absolutely-positioned
 * header.
 */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-32">{children}</main>
      <Footer />
    </>
  );
}
