import Image from "next/image";
import { CheckIcon } from "../common/Icons";
import { clarityPoints } from "./data";

// "Visa Assistance with Clarity and Care" — text + check list + photo
export default function ScClarity() {
  return (
    <section className="sc-section sc-bg-light" aria-labelledby="sc-clarity-title">
      <div className="sc-container sc-split">
        <div>
          <p className="sc-tag">Procedural Discipline</p>
          <h2 id="sc-clarity-title" className="sc-h2">Visa Assistance with Clarity and Care.</h2>
          <p className="sc-lead">
            Visa applications involve important personal and travel-related information. Our
            approach is to provide clear guidance and help customers understand the relevant
            requirements and next steps.
          </p>
          <ul className="sc-checks">
            {clarityPoints.map((point) => (
              <li key={point}>
                <span className="sc-check"><CheckIcon className="sc-icon-12" /></span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="sc-clarity-photo">
          <Image
            src="/img/how-it-works/support.jpg"
            alt="Advisor reviewing visa documents with a client"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="sc-cover"
          />
        </div>
      </div>
    </section>
  );
}
