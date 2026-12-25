import { Bus, Database, Rack, Specialist } from '../art';

export default function Investigation() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1120 325"
      className="team cap-ink about-scene"
      strokeLinecap="round"
    >
      <defs>
        <pattern
          id="floor"
          patternUnits="userSpaceOnUse"
          width="56"
          height="28"
        >
          <path d="M0 14 28 0 56 14 28 28Z" strokeWidth=".6" />
          <circle cx="28" r="1.6" fill="var(--ink)" />
        </pattern>
        <pattern id="lens" patternUnits="userSpaceOnUse" width="18" height="18">
          <path d="M0 18V0H18" strokeWidth=".8" />
        </pattern>
      </defs>
      <path
        d="M0 220 280 80 560 220 840 80 1120 220 930 315 720 210 560 290 400 210 190 315Z"
        fill="url(#floor)"
        stroke="none"
        opacity=".24"
      />
      <path
        d="M52 108 214 27h76l78 39M46 117l168-84h76l66 33M851 76l69-35h77l61 31M865 76l58-29h74l76 38"
        opacity=".4"
      />
      {[
        [62, 54],
        [247, 115],
        [410, 34],
        [710, 58],
        [867, 32],
        [1062, 108],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-5 0H5M0 -5V5" opacity=".6" />
          <path d="M0 10v35" strokeDasharray="2 4" opacity=".5" />
          <circle cy="49" r="2.5" fill="var(--signal)" stroke="none" />
        </g>
      ))}
      <Rack x={141} y={54} w={115} rows={5} accent />
      <Database x={967} y={192} />
      <Bus
        d="M156 217l-34 17q-16 8 0 16l85 43q16 8 32 0l105-53q16-8 32 0l88 44q16 8 32 0l80-40q16-8 32 0l49 24q16 8 32 0l76-40q16-8 32 0l126 63q16 8 32 0l51-25q16-8 0-16l-37-19"
        count={3}
      />
      <path d="M217 168h219m223 0h247" strokeDasharray="3 6" />
      <path
        d="M240 168h36l8-13 8 20 7-7h105l9-16 9 25 8-9h56m139 0h64l10-18 8 29 8-11h142l6-15 10 24 6-9h32"
        stroke="var(--brand)"
        strokeWidth="2.5"
      />
      <g transform="translate(254 66) rotate(-7 81 70)">
        <Specialist type={1} width={162} />
      </g>
      <g transform="translate(710 72) rotate(7 83 72)">
        <Specialist type={3} width={166} />
      </g>
      <g
        transform="translate(550 130)"
        stroke="var(--robot-ink)"
        strokeWidth="1.7"
      >
        <ellipse
          cx="31"
          cy="158"
          rx="134"
          ry="12"
          stroke="none"
          fill="var(--art-shadow)"
        />
        <g transform="rotate(-41)">
          <path d="M-13 82h26v54h-26z" fill="var(--edge)" />
          <rect
            x="-19"
            y="115"
            width="38"
            height="100"
            rx="11"
            fill="var(--signal)"
          />
          <path d="M-11 128v71" stroke="#ffd4ae" strokeWidth="3" />
          <rect
            x="-21"
            y="109"
            width="42"
            height="13"
            rx="4"
            fill="var(--paper)"
          />
          <path d="M-18 192h36m-36 6h36m-33 6h30" />
        </g>
        <circle cy="5" r="102" fill="var(--edge)" />
        <circle r="102" fill="var(--paper)" />
        <circle r="91" fill="var(--edge)" />
        <circle cy="3" r="87" fill="var(--surface)" />
        <circle cy="3" r="86" fill="url(#lens)" opacity=".24" stroke="none" />
        <path
          d="M-79 -55a96 96 0 0 1 77-41M-91 -32l4-9"
          stroke="var(--signal)"
          strokeWidth="3"
        />
        <path d="M-81 14h163M0 -80v157" strokeDasharray="4 5" opacity=".5" />
        <path
          d="M-79 14h22l12-21 16 44 22-92 20 114 17-61 10 16h40"
          stroke="var(--brand)"
          strokeWidth="5"
        />
        <circle
          cx="-7"
          cy="-55"
          r="12"
          fill="var(--tint)"
          stroke="var(--brand)"
        />
        <circle cx="-7" cy="-55" r="5" fill="var(--signal)" stroke="none" />
      </g>
    </svg>
  );
}
