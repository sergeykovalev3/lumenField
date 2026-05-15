type IconProps = {
  className?: string;
  size?: number;
};

export function IconSealCheck({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M12 2.5 5 6v5.5c0 4.25 2.9 7.9 7 9 4.1-1.1 7-4.75 7-9V6l-7-3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4.5-5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSignalRails({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M4 14c2.5-4 5.5-4 8 0s5.5 4 8 0"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M5 10c2.2-3 5-3 7 0s4.8 3 7 0"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.65"
      />
      <circle cx="12" cy="18" r="1.35" fill="currentColor" />
    </svg>
  );
}

export function IconKeyCrystal({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M10.5 3 4 9.5 12 21l8-11.5L13.5 3h-3Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M4 9.5h16M10.5 3 12 7l1.5-4"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconPrismLayers({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M12 3 4 7.5 12 12l8-4.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function IconOrbitNova({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <ellipse
        cx="12"
        cy="12"
        rx="8"
        ry="3.5"
        stroke="currentColor"
        strokeWidth="1.15"
        transform="rotate(-18 12 12)"
      />
      <circle cx="17.5" cy="9" r="1.2" fill="currentColor" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function IconVaultGlass({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3l-7 4-7-4Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M5 10v8h14v-8" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M9 15h6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function IconPulseProposal({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path d="M6 19V5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10 19v-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 19V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M18 19v-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function IconBalanceFan({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path d="M7 18c-2-4-1-8 5-10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M17 18c2-4 1-8-5-10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="12" cy="9" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconEpochOrbit({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.15" />
      <path
        d="M12 5a8 8 0 0 1 0 14"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="12" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconCouncilHall({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 20V10l7-4 7 4v10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M9 20v-6h6v6"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M2 20h20" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function IconMailOrbit({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <rect
        x="3.5"
        y="6.5"
        width="17"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4 8.5 12 14l8-5.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconTickerArc({ className, size = 24 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M4 16c3-6 7.5-8.5 16-5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M17 12h4v4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="17" r="1.1" fill="currentColor" />
    </svg>
  );
}
