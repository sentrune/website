/* Original approval-boundary mark: read-only investigation on the left, a
   signed human gate in the middle, authorized execution on the right. The
   drawing is decorative because the surrounding prose and mono facts carry
   the same meaning in text. */
export function ApprovalBoundary({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Read-only investigation bundle */}
      <rect
        x="1"
        y="30"
        width="82"
        height="90"
        rx="7"
        stroke="currentColor"
        strokeOpacity="0.32"
      />
      <path
        d="M13 45h58M13 57h44M13 69h52M13 81h36M13 93h48"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13 105h24"
        stroke="#7ea9ff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="13" cy="18" r="3" fill="#7ea9ff" />
      <path
        d="M20 18h44"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Proposal wire into the gate */}
      <path
        d="M86 75h28"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d="m108 70 6 5-6 5"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Human approval gate */}
      <rect
        x="122"
        y="2"
        width="1.5"
        height="146"
        fill="currentColor"
        fillOpacity="0.22"
        strokeDasharray="3 4"
      />
      <rect
        x="120"
        y="47"
        width="56"
        height="56"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M141 79v-7a7 7 0 0 1 14 0v7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="137"
        y="79"
        width="22"
        height="14"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M148 84v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M126 38h44"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M126 112h44"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Signed grant out to execution */}
      <path
        d="M180 75h30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d="m204 69 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Authorized execution + verification */}
      <rect
        x="217"
        y="30"
        width="42"
        height="90"
        rx="7"
        stroke="#4ad49a"
        strokeOpacity="0.65"
      />
      <path
        d="M238 58c-6-2.6-11-2.6-11-2.6s-5 0-11 2.6v9.7c0 7 4.6 12.3 11 14.6 6.4-2.3 11-7.6 11-14.6V58Z"
        stroke="#4ad49a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m232 68.5 2.6 2.6 4.6-4.8"
        stroke="#4ad49a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M226 96h24M226 105h16"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
