import { CheckIcon, GavelIcon } from "../common/Icons";

// "Important Things to Know Before Applying" — legal notice box
export default function VcNotice({ notice }) {
  return (
    <section className="vc-notice" aria-labelledby="vc-notice-title">
      <div className="vc-container">
        <div className="vc-notice-box">
          <div className="vc-notice-head">
            <span className="vc-notice-icon">
              <GavelIcon className="vc-icon-18" />
            </span>
            <div>
              <p className="vc-eyebrow">Legal &amp; Compliance Notice</p>
              <h2 id="vc-notice-title" className="vc-notice-title">Important Things to Know Before Applying</h2>
            </div>
          </div>
          <ul className="vc-notice-list">
            {notice.points.map((p) => (
              <li key={p}>
                <CheckIcon className="vc-icon-14" />
                {p}
              </li>
            ))}
          </ul>
          <p className="vc-footnote">{notice.footnote}</p>
        </div>
      </div>
    </section>
  );
}
