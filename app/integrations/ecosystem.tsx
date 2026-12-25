import { ArrowRight } from 'lucide-react';
import { Bus, Database, Rack } from '../art';

function SignalExchange() {
  return (
    <svg
      className="cap-ink"
      viewBox="0 0 560 365"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="exchange-dots"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="7"
            cy="7"
            r="1"
            stroke="none"
            fill="var(--ink)"
            opacity=".38"
          />
        </pattern>
      </defs>
      <path
        d="M0 116 250 0H360L560 100V242L330 357H220L0 247Z"
        fill="url(#exchange-dots)"
        stroke="none"
      />
      <path
        d="M10 213 405 15M96 309 541 86M79 40 535 268M18 131 415 330"
        opacity=".5"
        strokeDasharray="4 6"
      />
      <Bus
        d="M120 102l142 71M300 172l144-72M300 199l128 64M260 199l-128 64"
        count={3}
      />
      <Rack x={115} y={15} w={86} rows={3} />
      <g transform="translate(444 106) scale(.79)">
        <Database x={0} y={0} />
      </g>
      <g transform="translate(280 171)">
        <path
          d="M-99 37 0 86 99 37 0 -12Z"
          fill="var(--art-shadow)"
          stroke="none"
        />
        <path d="M-90 0v27L0 72l90-45V0Z" fill="var(--paper)" />
        <path d="M0 45v27l90-45V0Z" fill="var(--edge)" />
        {[-1, 1].map((side) => (
          <g key={side} transform={`matrix(${side} -.5 0 1 0 45)`}>
            {[12, 32, 52].map((x) => (
              <g key={x} transform={`translate(${x} 7)`}>
                <rect width="14" height="12" rx="1" fill="var(--ink)" />
                <path d="M2 3H12V9H2Z" fill="var(--paper)" />
              </g>
            ))}
            <circle cx="78" cy="13" r="3" fill="var(--signal)" />
          </g>
        ))}
        <path d="M-90 0 0 -45 90 0 0 45Z" fill="var(--paper)" />
        <path
          d="M-79 0 0 -39.5 79 0 0 39.5Z"
          fill="var(--signal)"
          stroke="var(--wire-edge)"
        />
        <path
          d="M-50 2H-29L-19 -9 -8 16 5 -20 16 2H51"
          stroke="white"
          strokeWidth="4"
        />
      </g>
      {/* A repository and a message queue on the two near branches. */}
      <g transform="translate(115 244)">
        {[24, 12, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-84 0v7L8 53l77-39V7" fill="var(--edge)" />
            <path d="M-84 0 -7 -39 85 7 8 46Z" fill="var(--paper)" />
          </g>
        ))}
        <g
          transform="matrix(1 .5 -1 .5 0 3)"
          strokeWidth="4"
          stroke="var(--brand)"
        >
          <path d="M-19 -23V22M20 -15V-6Q20 3 8 3H-19" />
          {['-19 -24', '-19 22', '20 -18'].map((point) => (
            <circle
              key={point}
              transform={`translate(${point})`}
              r="6"
              fill="var(--paper)"
            />
          ))}
        </g>
      </g>
      <g transform="translate(365 257)">
        {[0, 47, 94].map((x) => (
          <g key={x} transform={`translate(${x} ${x / 2})`}>
            <path d="M-20 0 20 20 60 0V-42H-20Z" fill="var(--paper)" />
            <path d="M20 20V-22L60 -42V0Z" fill="var(--edge)" />
            <path d="M-20 -42 20 -62 60 -42 20 -22Z" fill="var(--paper)" />
            <path
              d="M-5 -34 35 -54 45 -49 5 -29V-17L-5 -22Z"
              fill="var(--signal)"
            />
            <path d="M-14 -12l14 7M-14 -7l9 4.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Ecosystem() {
  return (
    <div className="band" id="ecosystem">
      <section className="section signal-exchange">
        <div>
          <div className="kicker">Engineering ecosystem</div>
          <h2>Follow the evidence across your stack.</h2>
          <p className="feature-lead">
            A queue can grow while every worker looks healthy. AI Engineer can
            compare broker lag with a database lock or a recent rollout to
            narrow down the next check.
          </p>
          <SignalExchange />
        </div>
        <div className="signal-directory">
          <div>
            <h3>Metrics, logs & traces</h3>
            <p>
              Compare metrics from <strong>Prometheus</strong> or a compatible
              backend with Linux journals and app logs in <strong>Loki</strong>.
              Follow OpenTelemetry spans in <strong>Tempo</strong> and open
              linked Grafana dashboards.
            </p>
          </div>
          <div>
            <h3>Hosts & containers</h3>
            <p>
              Edge collects Linux host and process data and can record Docker
              events. A separately configured <strong>Kubernetes</strong>{' '}
              adapter can add pod events and rollout history, subject to pilot qualification.
            </p>
          </div>
          <div>
            <h3>Databases & caches</h3>
            <p>
              Configure Edge exporters for{' '}
              <strong>PostgreSQL, Redis, MySQL</strong> and{' '}
              <strong>MongoDB</strong>. Separate, operator-configured adapters
              reveal PostgreSQL lock waits and Redis memory pressure.
            </p>
          </div>
          <div>
            <h3>Message brokers</h3>
            <p>
              With operator-configured adapters, spot a lagging{' '}
              <strong>Kafka</strong> consumer group or a{' '}
              <strong>RabbitMQ</strong> queue with too few consumers.
            </p>
          </div>
          <div>
            <h3>Source & team tools</h3>
            <p>
              Compare read-only Git history with configured{' '}
              <strong>GitHub</strong> or <strong>GitLab</strong> release events.
              Bring in a maintenance calendar through an approved MCP tool.
            </p>
            <a className="feature-link" href="/extensibility/#context">
              Explore tools & runbooks <ArrowRight />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
