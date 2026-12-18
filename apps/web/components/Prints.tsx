export function Prints() {
  return (
    <svg className="prints" aria-hidden="true" viewBox="0 0 152 94">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#8872fa" />
          <stop offset="1" stopColor="#ffd1bc" />
        </linearGradient>
      </defs>
      <g stroke="white" strokeWidth="4">
        <rect
          x="21"
          y="21"
          width="72"
          height="58"
          rx="8"
          fill="#6edbc3"
          transform="rotate(-17 57 50)"
        />
        <rect
          x="59"
          y="21"
          width="72"
          height="58"
          rx="8"
          fill="#ffb675"
          transform="rotate(17 95 50)"
        />
        <rect x="37" y="9" width="78" height="68" rx="9" fill="url(#sky)" />
      </g>
      <circle cx="89" cy="31" r="10" fill="#fff3ba" />
      <path fill="#7551cb" d="M39 54 62 32 91 61 113 48V69H39Z" />
      <path fill="#392276" d="M39 56Q61 71 83 52T113 40V69H39Z" />
      <path
        fill="#8954ed"
        d="m15 6 3 8 8 3-8 3-3 8-3-8-8-3 8-3zm120 57 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"
      />
    </svg>
  );
}
