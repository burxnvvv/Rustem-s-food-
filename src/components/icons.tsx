type P = { size?: number; className?: string };

export const PhoneIcon = ({ size = 22, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6.6 2.8h2.2c.5 0 .9.3 1 .8l.9 3.7c.1.4 0 .9-.4 1.2l-1.7 1.3a12.4 12.4 0 0 0 5.6 5.6l1.3-1.7c.3-.4.8-.5 1.2-.4l3.7.9c.5.1.8.5.8 1v2.2c0 1.5-1.2 2.7-2.7 2.6C10.6 19.4 4.6 13.4 4 5.5c-.1-1.5 1.1-2.7 2.6-2.7Z"
      fill="currentColor"
    />
  </svg>
);

export const ArrowDown = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 4v15m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ClockIcon = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v5l3.2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PinIcon = ({ size = 18, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Z" fill="currentColor" />
    <circle cx="12" cy="10" r="2.6" fill="#1c1b1a" />
  </svg>
);

/** Иконка «Халяль»: полумесяц со звездой внутри печати-галочки */
export const HalalIcon = ({ size = 64, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path
      className="ico-draw"
      d="M32 4l5.2 4.3 6.7-.9 2.6 6.2 6.2 2.6-.9 6.7L56 32l-4.2 5.2.9 6.7-6.2 2.6-2.6 6.2-6.7-.9L32 56l-5.2-4.2-6.7.9-2.6-6.2-6.2-2.6.9-6.7L8 32l4.2-5.2-.9-6.7 6.2-2.6 2.6-6.2 6.7.9Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path className="ico-fill" d="M36.5 20.5a11.5 11.5 0 1 0 0 23 12 12 0 1 1 0-23Z" fill="currentColor" />
    <path className="ico-fill" d="m40.5 27 1.4 2.9 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4Z" fill="currentColor" />
  </svg>
);

/** Иконка доставки: скутер с коробом, как в логотипе */
export const ScooterIcon = ({ size = 64, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <g className="ico-ride">
      <rect className="ico-fill" x="10" y="18" width="16" height="14" rx="2.5" fill="currentColor" />
      <path
        className="ico-draw"
        d="M14 44h22l6-12h6M42 32l-3-12h-5M22 36h14"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="ico-wheel" cx="16" cy="46" r="6" stroke="currentColor" strokeWidth="3" />
      <circle className="ico-wheel" cx="48" cy="46" r="6" stroke="currentColor" strokeWidth="3" />
    </g>
    <path className="ico-speed" d="M2 24h6M0 30h8M3 36h5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/** Иконка заказа по телефону: трубка с волнами */
export const CallIcon = ({ size = 64, className }: P) => (
  <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path
      className="ico-fill ico-ring"
      d="M17 8h6c1.2 0 2.2.8 2.5 2l2.3 9.3c.3 1.1-.1 2.3-1 3l-4.3 3.3a31 31 0 0 0 14 14l3.3-4.3c.7-.9 1.9-1.3 3-1l9.3 2.3c1.2.3 2 1.3 2 2.5v6c0 3.8-3.1 6.8-6.9 6.6C27.6 50.4 12.6 35.4 11.1 15c-.3-3.8 2.7-7 6.5-7Z"
      fill="currentColor"
    />
    <path className="ico-wave ico-wave-1" d="M38 10a16 16 0 0 1 16 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path className="ico-wave ico-wave-2" d="M38 18a8 8 0 0 1 8 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
