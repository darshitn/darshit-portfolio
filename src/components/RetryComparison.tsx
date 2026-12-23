import { useState } from "react";

// Wasted attempts by failure type in RecoverAI's results_summary.json.
const reasons = [
  ["Hard decline", 8, 0],
  ["Insufficient funds", 16, 13],
  ["Authentication", 5, 3],
  ["Gateway error", 2, 2],
] as const;
const baseline = reasons.reduce((n, row) => n + row[1], 0);
const policy = reasons.reduce((n, row) => n + row[2], 0);

export default function RetryComparison() {
  const [detail, setDetail] = useState(false);
  const totals = [["All failures", baseline, policy]] as const;
  return <figure className="retry">
    <div className="retry-heading">
      <span>Simulation · 50 failures</span>
      <button type="button" onClick={() => setDetail(!detail)}>
        {detail ? "Show totals" : "By failure type"}
      </button>
    </div>
    <strong>{Math.round(100 * (1 - policy / baseline))}% fewer wasted retries</strong>
    <div className="retry-key"><span>Baseline</span><span>Cost-aware policy</span></div>
    <div className="bars" aria-live="polite">
      {(detail ? reasons : totals).map(([name,before,after]) => <div key={name}>
        <div>{name}</div>
        {[before,after].map((value,i) => <div className="measure" key={i}>
          <i aria-hidden="true" style={{width: value * 100 / (detail ? 16 : baseline) + "%"}}/>
          <span className="sr-metric">{i ? "Cost-aware policy" : "Baseline"}</span>{value}
        </div>)}
      </div>)}
    </div>
    <figcaption>Both policies recovered 18 payments worth ₹34,032.</figcaption>
  </figure>;
}
