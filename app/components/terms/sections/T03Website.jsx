import TsSection from "../TsSection";
import { BanIcon } from "../TsIcons";
import { prohibited } from "../data";

export default function T03Website() {
  return (
    <TsSection id="use-of-website" number={3} title="Use of Website & Digital Portal">
      <p className="ts-p">
        We grant you a limited, non-exclusive, non-transferable, revocable license to access and
        interact with our web platform strictly for legitimate personal travel preparation or
        authorized corporate employee relocation.
      </p>
      <p className="ts-subhead">Prohibited Activities &amp; System Integrity Violations:</p>
      <ul className="ts-ban-grid">
        {prohibited.map((text) => (
          <li key={text}>
            <BanIcon className="ts-icon-14 ts-red" />
            {text}
          </li>
        ))}
      </ul>
    </TsSection>
  );
}
