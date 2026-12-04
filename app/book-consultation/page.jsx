import "../styles/book-consultation.css";
import BookHero from "../components/book/BookHero";
import BookSteps from "../components/book/BookSteps";
import BookFormSection from "../components/book/BookFormSection";
import BookClarity from "../components/book/BookClarity";
import BookTopics from "../components/book/BookTopics";
import BookChecklist from "../components/book/BookChecklist";
import BookFaq from "../components/book/BookFaq";
import BookCta from "../components/book/BookCta";

// SEO: title and description for this page
export const metadata = {
  title: "Book a Consultation",
  description:
    "Book a one-on-one visa consultation with The Visa Hub specialists by video or phone and get clear guidance for your journey.",
};

// URL: /book-consultation  (linked from Visa Services "Visa Consultation")
// Only BookForm is a Client Component; everything else is server-rendered.
export default function BookConsultationPage() {
  return (
    <main className="bk-page">
      <BookHero />
      <BookSteps />
      <BookFormSection />
      <BookClarity />
      <BookTopics />
      <BookChecklist />
      <BookFaq />
      <BookCta />
    </main>
  );
}
