import {
  BriefcaseIcon,
  GraduationIcon,
  LuggageIcon,
  PlaneConnectIcon,
  PlaneIcon,
} from "../../common/Icons";

const icons = {
  plane: PlaneIcon,
  briefcase: BriefcaseIcon,
  graduation: GraduationIcon,
  luggage: LuggageIcon,
  transit: PlaneConnectIcon,
};

/* Visa classification table.
   Wrapped in a scroll box so it never breaks the layout on phones. */
export default function VisaTable({ caption, columns, rows }) {
  return (
    <div className="bd-table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="bd-table">
        <caption className="bd-sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const Icon = icons[row.icon];
            return (
              <tr key={row.category}>
                <th scope="row">
                  <span className="bd-table-cat">
                    {Icon && <Icon className="bd-icon-14" />}
                    {row.category}
                  </span>
                </th>
                <td>{row.validity}</td>
                <td className="bd-teal">{row.proof}</td>
                <td className="bd-table-strong">{row.window}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
