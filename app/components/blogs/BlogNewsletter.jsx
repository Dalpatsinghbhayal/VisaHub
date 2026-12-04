import { MailIcon } from "../common/Icons";
import NewsletterForm from "./NewsletterForm";

export default function BlogNewsletter() {
  return (
    <section className="blog-news-wrap" aria-labelledby="blog-news-title">
      <div className="blog-container">
        <div className="blog-news">
          <div>
            <p className="blog-news-eyebrow">
              <MailIcon className="blog-icon-14" />
              Diplomatic Journal Dispatch
            </p>
            <h2 id="blog-news-title" className="blog-news-title">
              Stay Informed for Your Next Journey.
            </h2>
            <p className="blog-news-text">
              Receive curated visa policy alerts, embassy timeline updates, and
              destination insights straight to your inbox.
            </p>
          </div>

          <div>
            <NewsletterForm />
            <p className="blog-news-note">
              Strict privacy standards. No marketing spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
