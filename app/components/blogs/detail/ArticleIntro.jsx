/* Intro card. The first paragraph gets a drop cap (big first letter, done in CSS). */
export default function ArticleIntro({ paragraphs }) {
  return (
    <div className="bd-intro">
      {paragraphs.map((text, i) => (
        <p key={i} className={i === 0 ? "bd-intro-first" : "bd-intro-text"}>
          {text}
        </p>
      ))}
    </div>
  );
}
