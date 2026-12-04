import "./styles/not-found.css";
import NfHero from "./components/not-found/NfHero";
import NfRoutes from "./components/not-found/NfRoutes";
import NfHelp from "./components/not-found/NfHelp";

// SEO: Next.js adds "noindex" to 404 pages automatically
export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist or has moved.",
};

// Next.js shows this page for every URL that does not exist,
// and whenever a page calls notFound() (e.g. a wrong blog slug).
export default function NotFound() {
  return (
    <main className="nf-page">
      <NfHero />
      <NfRoutes />
      <NfHelp />
    </main>
  );
}
