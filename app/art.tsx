import { useId } from 'react';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const paper = 'var(--paper)',
  edge = 'var(--edge)',
  ink = 'var(--ink)',
  orange = 'var(--signal)';

// Orthographic projection with a shared 1:2 slope across all equipment.
export function Rack({
  x,
  y,
  w = 100,
  rows = 5,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  rows?: number;
  accent?: boolean;
}) {
  const h = rows * 20 + 12;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        fill="var(--art-shadow)"
        stroke="none"
        d={`M-100 ${h + 50}l100 -55 104 53 -100 55Z`}
      />
      <g transform="matrix(1 .5 -1 .5 0 0)">
        <rect width={w} height={76} fill={accent ? orange : paper} />
        <rect x="5" y="5" width={w - 10} height="66" fill="none" />
        {range(14).map((i) => (
          <path key={i} d={`M${12 + i * 3} 16v43`} opacity=".6" />
        ))}
        <path d={`M${w - 23} 51h12v10h-12z`} fill={accent ? paper : orange} />
      </g>
      <g transform={`matrix(1 .5 0 1 -76 38)`}>
        <rect width={w} height={h} fill={paper} />
        {range(rows).map((i) => (
          <g key={i} transform={`translate(4 ${6 + 20 * i})`}>
            <rect
              width={w - 8}
              height="18"
              rx="1"
              fill={accent && i === 0 ? orange : edge}
            />
            <rect x="3" y="3" width={w * 0.58} height="11" fill={paper} />
            {range(Math.floor(w / 8)).map((j) => (
              <path key={j} d={`M${6 + j * 4.5} 5v7`} />
            ))}
            <circle cx={w - 19} cy="9" r="3" fill={i % 3 ? paper : orange} />
            <path d={`M${w - 32} 7h6m-6 4h6`} />
          </g>
        ))}
      </g>
      <g transform={`matrix(1 -.5 0 1 ${w - 76} ${38 + w / 2})`}>
        <rect width="76" height={h} fill={edge} />
        <rect x="4" y="4" width="68" height={h - 8} fill={paper} />
        {range(18).map((i) => (
          <path key={i} d={`M${10 + i * 3.2} 11v${h - 23}`} opacity=".55" />
        ))}
        <rect
          width="17"
          height="18"
          x="51"
          y={h - 28}
          fill={orange}
          stroke="none"
        />
      </g>
    </g>
  );
}

export function Database({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(4).map((i) => (
        <g key={i} transform={`translate(0 ${-i * 31})`}>
          <path
            d="M-61 0V28A61 30 0 0 0 61 28V0"
            fill={i === 2 ? orange : paper}
          />
          {range(22).map((j) => {
            const t = j * 0.046;
            return (
              <path
                key={j}
                d={`M${(-61 * Math.cos(t)).toFixed(3)} ${(30 * Math.sin(t)).toFixed(3)}v28`}
                opacity=".55"
              />
            );
          })}
          <ellipse rx="61" ry="30" fill={edge} />
          <ellipse rx="54" ry="26" fill={paper} />
          <path d="M21 42l18 -5" strokeWidth="4" />
          <circle cx="12" cy="43" r="2" fill={orange} />
        </g>
      ))}
      {range(7).map((i) => (
        <ellipse
          key={i}
          rx={12 + i * 5}
          ry={6 + i * 2.5}
          cy="-93"
          fill="none"
          opacity=".6"
        />
      ))}
      <ellipse rx="9" ry="4" cy="-93" fill={orange} />
    </g>
  );
}

export function Bus({ d, count = 4 }: { d: string; count?: number }) {
  return (
    <g fill="none">
      {range(count).map((i) => (
        <g key={i} transform={`translate(0 ${i * 6})`}>
          <path d={d} strokeWidth="6" stroke="var(--wire-edge)" />
          <path d={d} strokeWidth="4.5" stroke={orange} />
          <path
            d={d}
            strokeWidth="1"
            transform="translate(0 -1)"
            stroke="#ffd4ae"
          />
        </g>
      ))}
    </g>
  );
}

export function Field({ side }: { side: 'left' | 'right' }) {
  const id = useId();
  return (
    <svg
      className={`field ${side}`}
      viewBox="0 0 440 680"
      aria-hidden="true"
      fill="none"
      stroke={ink}
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id={id} width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16L32 0 64 16 32 32Z" strokeWidth=".55" />
          <circle cx="32" cy="0" r="1.5" fill={ink} />
        </pattern>
      </defs>
      <path
        fill={`url(#${id})`}
        opacity=".22"
        stroke="none"
        d="M-80 230L370 5 590 115V700H-80Z"
      />
      {range(7).map((i) => (
        <path
          key={i}
          d={`M-50 ${180 + i * 8}l180 -90h62l120 -60`}
          opacity=".34"
        />
      ))}
      {[
        [85, 67],
        [205, 110],
        [305, 52],
        [280, 179],
        [40, 425],
        [389, 215],
        [130, 548],
        [334, 500],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 -6v12m-6 -6h12" opacity=".5" />
          <path d="M0 8v58" strokeDasharray="2 5" opacity=".35" />
          <circle cy="70" r="3" fill={orange} stroke="none" />
        </g>
      ))}
      {side === 'left' ? (
        <>
          <Rack x={30} y={90} rows={6} w={78} />
          <Rack x={219} y={145} rows={3} w={92} />
          <Bus d="M-44 272l88 44q19 10 40 0l75-38q18-9 37 0l173 87" />
          <Rack x={124} y={200} rows={4} w={112} accent />
          <Bus
            d="M144 340l-63 32q-16 8 0 16l76 38q17 9 36 0l111-55 88 44"
            count={5}
          />
          <Database x={6} y={426} />
          <Rack x={184} y={474} w={115} rows={3} />
          <Bus d="M-16 463l112 56q19 10 0 20l-117 58" />
        </>
      ) : (
        <>
          <Rack x={392} y={122} w={106} rows={4} />
          <Rack x={117} y={204} w={75} rows={2} />
          <Bus d="M475 259l-63 32q-16 8-33 0l-66-33q-18-9-37 0l-208 104" />
          <Database x={295} y={256} />
          <Bus
            d="M455 318l-76 38q-18 9-40 0l-67-34q-16-8-32 0l-161 81"
            count={5}
          />
          <Rack x={411} y={320} w={89} rows={5} accent />
          <Rack x={276} y={403} rows={3} w={110} />
          <Bus d="M499 480l-143 72q-19 10-41 0l-180-90" />
        </>
      )}
    </svg>
  );
}

export function Machine() {
  return (
    <svg
      className="machine"
      viewBox="0 0 360 310"
      fill="none"
      stroke={ink}
      strokeWidth="1.1"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <Rack x={185} y={10} rows={6} w={140} accent />
      <Bus d="M0 299l100-50q18-9 0-18l-28-14q-18-9 0-18l56-28" />
    </svg>
  );
}

export function Specialist({ type, width }: { type: number; width?: number }) {
  return (
    <svg
      width={width}
      height={width && (width * 157) / 180}
      viewBox="0 0 180 157"
      className="specialist"
      fill={paper}
      stroke="var(--robot-ink)"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g className="bot-head">
        <rect x="13" y="70" width="154" height="41" rx="6" fill={orange} />
        <rect x="25" y="43" width="130" height="94" rx={type === 2 ? 29 : 21} />
        <path
          fill={edge}
          d="M33 109q4 20 23 20h68q20 0 24-20l-1 13q-5 15-22 15H53q-14 0-19-14Z"
          stroke="none"
        />
        {type === 0 ? (
          <>
            <path d="M55 43V27h70v16" fill={edge} />
            {[29, 21, 13].map((y) => (
              <g key={y}>
                <rect
                  x="54"
                  y={y}
                  width="72"
                  height="8"
                  rx="3"
                  fill={y === 21 ? orange : paper}
                />
                <path d={`M62 ${y + 4}h7m38 0h12`} />
              </g>
            ))}
            {range(9).map((j) => (
              <path key={j} d={`M${64 + j * 6} 36v6`} />
            ))}
          </>
        ) : type === 1 ? (
          <>
            <path d="M46 41V18m88 23V18" strokeWidth="4" />
            <circle cx="46" cy="16" r="6" fill={orange} />
            <circle cx="134" cy="16" r="6" fill={orange} />
            <path d="M75 34q15-14 30 0M82 38q8-7 16 0" fill="none" />
          </>
        ) : type === 2 ? (
          <>
            <path d="M31 76V39q59-34 118 0v37" />
            <rect x="20" y="50" width="140" height="23" rx="10" fill={orange} />
            <path d="M77 46V26h26v20" fill={orange} />
          </>
        ) : (
          <>
            <path d="M25 82C14 9 166 9 155 82" fill="none" strokeWidth="7" />
            <rect x="12" y="75" width="16" height="42" rx="5" fill={orange} />
            <rect x="152" y="75" width="16" height="42" rx="5" fill={orange} />
            <path d="M79 51l-7 6 7 6m22-12 7 6-7 6m-9-13-5 14" fill="none" />
          </>
        )}
        {[20, 160].map((x) => (
          <path
            key={x}
            d={`M${x - 2} 81h4m-4 6h4m-4 6h4m-4 6h4`}
            strokeWidth="1.6"
          />
        ))}
        <rect x="34" y="70" width="112" height="50" rx="14" fill={edge} />
        <rect x="38" y="74" width="104" height="42" rx="11" fill="#202020" />
        <path
          d="M44 94h92m-92 6h92m-92 6h92m-92-18h92m-92-6h92"
          opacity=".18"
          stroke="#aaa"
          strokeWidth=".8"
        />
        <path d="M49 57h15m52 0h15M44 126h13m66 0h13" strokeWidth="2" />
        {[36, 144].map((x) => (
          <circle key={x} cx={x} cy={65} r={2} fill={orange} />
        ))}
        <g className="eyes" fill="#fff" stroke="none">
          <rect x="66" y="88" width="8" height="15" rx="3" />
          <rect x="106" y="88" width="8" height="15" rx="3" />
        </g>
        <path d="M77 127h26" strokeWidth="3" />
        <path d="M46 90q1-9 12-10" stroke="#888" fill="none" />
        {type === 3 && (
          <>
            <path d="M15 112q5 32 57 28" fill="none" strokeWidth="4" />
            <rect x="58" y="135" width="22" height="10" rx="5" fill={orange} />
          </>
        )}
      </g>
    </svg>
  );
}
