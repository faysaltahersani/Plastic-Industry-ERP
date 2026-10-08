import type { Notify } from "@/components/layout/app-shell";
import { loginActivity } from "./user-access-data";

const chartWidth = 430;
const chartHeight = 185;
const xStep = chartWidth / (loginActivity.length - 1);
const yFor = (value: number) => chartHeight - (value / 120) * chartHeight;
const points = loginActivity.map((item, index) => `${index * xStep},${yFor(item.value)}`).join(" ");
const areaPath = `M0 ${chartHeight} L${loginActivity.map((item, index) => `${index * xStep} ${yFor(item.value)}`).join(" L")} L${chartWidth} ${chartHeight} Z`;

export function LoginActivityCard({ notify }: { notify: Notify }) {
  return (
    <article className="panel user-login-card">
      <div className="card-header"><div><h2>Login activity</h2><p>Successful sign-ins during the last 7 days</p></div><button type="button" className="text-action" onClick={() => notify("Login report opened")}>View report →</button></div>
      <div className="login-chart-wrap">
        <div className="login-y-axis" aria-hidden="true"><span>120</span><span>90</span><span>60</span><span>30</span><span>0</span></div>
        <div className="login-chart" role="img" aria-label="Successful sign-ins over the last seven days">
          <div className="login-grid-lines" aria-hidden="true">{[0, 1, 2, 3, 4].map((line) => <i key={line} />)}</div>
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none" aria-hidden="true">
            <path className="login-area" d={areaPath} />
            <polyline className="login-line" points={points} />
            {loginActivity.map((item, index) => <circle key={item.day} cx={index * xStep} cy={yFor(item.value)} r="4.5" />)}
          </svg>
          <div className="login-x-axis">{loginActivity.map((item) => <span key={item.day}>{item.day}</span>)}</div>
        </div>
      </div>
      <footer className="login-chart-footer"><span><i />Successful sign-ins</span><span><strong>+12.4%</strong> vs previous week</span></footer>
    </article>
  );
}
