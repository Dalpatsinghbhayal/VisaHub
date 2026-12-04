import Image from "next/image";

// Photo inside the article with a caption bar (lazy-loaded)
export default function ArticleFigure({ image, alt, caption, label }) {
  return (
    <figure className="bd-figure">
      <div className="bd-figure-photo">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 797px"
          className="bd-cover"
        />
      </div>
      <figcaption className="bd-figure-caption">
        <span>{caption}</span>
        <span className="bd-figure-label">{label}</span>
      </figcaption>
    </figure>
  );
}
