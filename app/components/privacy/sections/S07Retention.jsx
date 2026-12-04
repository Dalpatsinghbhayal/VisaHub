import PpSection from "../PpSection";
import { retentionRows } from "../data";

export default function S07Retention() {
  return (
    <PpSection id="retention" number={7} title="Data Retention">
      <p className="pp-lead">
        We do not maintain indefinite personal dossiers. Personal records are retained
        exclusively for the duration necessary to satisfy the specific mobility advisory purposes
        for which they were initially gathered:
      </p>
      {/* wrapper lets the table scroll sideways on small phones */}
      <div className="pp-table-wrap">
        <table className="pp-table">
          <thead>
            <tr>
              <th scope="col">Record Classification</th>
              <th scope="col">Standard Retention Window</th>
              <th scope="col">Operational Rationale</th>
            </tr>
          </thead>
          <tbody>
            {retentionRows.map((row) => (
              <tr key={row.type}>
                <th scope="row">{row.type}</th>
                <td>{row.window}</td>
                <td className="pp-td-muted">{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PpSection>
  );
}
