export default function EvidencePath() {
  return (
    <svg
      className="cap-ink evidence-path"
      viewBox="0 0 540 202"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M164 0V160M370 0V160" strokeDasharray="3 5" />
      <g transform="translate(10 30)">
        <rect x="4" y="5" width="114" height="93" rx="8" fill="var(--edge)" />
        <rect width="114" height="93" rx="8" fill="var(--paper)" />
        <rect x="9" y="10" width="96" height="64" rx="3" fill="#242422" />
        <path
          d="M18 27H67M18 36H93M18 45H55M18 63H85"
          stroke="#a7a69e"
          strokeWidth="3"
        />
        <path d="M18 54H78" stroke="var(--signal)" strokeWidth="4" />
        <circle cx="97" cy="84" r="3" fill="var(--signal)" />
        <path d="M14 84H41M24 99V108M87 99V108M6 108H105" />
      </g>
      <path d="M88 84H211" stroke="var(--brand)" strokeWidth="3" />
      <path d="M198 76L211 84 198 92" stroke="var(--brand)" strokeWidth="3" />
      <g transform="translate(218 30)">
        <path
          d="M0 103V12Q0 4 8 4H36L47 16H99Q105 16 105 24V103Z"
          fill="var(--edge)"
        />
        <g transform="rotate(8 60 65)">
          <path d="M17 -4H80L96 12V91H17Z" fill="var(--paper)" />
          <path d="M80 -4V12H96M30 14H62M30 23H84M30 32H78" />
          <path d="M30 41H64" stroke="var(--brand)" strokeWidth="4" />
        </g>
        <path
          d="M0 103 -8 54Q-9 48 -2 48H35L44 57H94Q100 57 100 63L105 103Z"
          fill="var(--paper)"
        />
        <path
          d="M16 78H29L34 69 42 90 49 74 54 78H81"
          stroke="var(--brand)"
          strokeWidth="3"
        />
      </g>
      <path
        d="M317 65H427"
        stroke="var(--brand)"
        strokeWidth="3"
        strokeDasharray="5 5"
      />
      <path d="M415 57L428 65 415 73" stroke="var(--brand)" strokeWidth="3" />
      <g transform="translate(472 80)">
        <circle r="51" fill="var(--paper)" />
        <circle r="44" strokeDasharray="1 4" strokeWidth="4" />
        {[0, 60, 120].map((angle) => (
          <ellipse key={angle} rx="15" ry="34" transform={`rotate(${angle})`} />
        ))}
        <circle r="8" fill="var(--signal)" stroke="var(--wire-edge)" />
      </g>
      <g
        textAnchor="middle"
        fontSize="18"
        fontFamily="var(--mono)"
        fill="var(--secondary)"
        stroke="none"
      >
        <text x="68" y="185">
          Your host
        </text>
        <text x="268" y="185">
          Workspace
        </text>
        <text x="462" y="185">
          External AI
        </text>
      </g>
    </svg>
  );
}
