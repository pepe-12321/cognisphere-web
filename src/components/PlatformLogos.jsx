export function AppleLogo({ size = 18, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.37 1.43c0 1.14-.42 2.2-1.26 3.18-.84.98-1.86 1.55-3.06 1.61-.06-.9.1-1.78.48-2.64.38-.86.98-1.58 1.8-2.16.82-.58 1.73-.9 2.73-.96.06.32.1.65.1.97h.21zm4.6 16.57c-.36.83-.79 1.6-1.29 2.31-.68.96-1.24 1.63-1.68 2.01-.67.62-1.39.94-2.16.96-.55 0-1.22-.16-2-.48-.78-.32-1.5-.48-2.16-.48-.69 0-1.43.16-2.23.48-.8.32-1.43.49-1.9.51-.74.03-1.48-.3-2.22-.99-.48-.42-1.07-1.12-1.76-2.11-.74-1.06-1.35-2.28-1.83-3.67-.51-1.5-.77-2.95-.77-4.35 0-1.61.35-2.99 1.04-4.15.55-.94 1.28-1.68 2.19-2.22.91-.54 1.9-.82 2.96-.84.59 0 1.36.18 2.31.54.95.36 1.56.54 1.83.54.2 0 .88-.21 2.03-.63 1.09-.39 2.01-.55 2.76-.49 2.04.16 3.57.97 4.59 2.42-1.82 1.1-2.72 2.64-2.7 4.62.02 1.54.58 2.82 1.68 3.84.5.48 1.06.85 1.68 1.11-.13.39-.27.76-.42 1.13z" />
    </svg>
  );
}

export function WindowsLogo({ size = 18, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 5.35 10.3 4.3v7.15H3V5.35Zm8.3-1.19L21 2.5v8.95h-9.7V4.16ZM3 12.55h7.3v7.15L3 18.65v-6.1Zm8.3 0H21v8.95l-9.7-1.66v-7.29Z" />
    </svg>
  );
}

export function LinuxLogo({ size = 18, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.6c-2.1 0-3.4 1.7-3.4 3.9 0 1 .2 1.8.2 2.5-1.6 1.3-3 3.4-3 5.9 0 2.9 2.4 5.3 6.2 5.3s6.2-2.4 6.2-5.3c0-2.5-1.4-4.6-3-5.9 0-.7.2-1.5.2-2.5 0-2.2-1.3-3.9-3.4-3.9Z" />
      <path d="M9.5 20.2c.4 1 .8 1.4 1.5 1.4h2c.7 0 1.1-.4 1.5-1.4" />
      <circle cx="10.4" cy="8.8" r=".7" fill="currentColor" stroke="none" />
      <circle cx="13.6" cy="8.8" r=".7" fill="currentColor" stroke="none" />
      <path d="M10.6 11.2c.4.6.9.9 1.4.9s1-.3 1.4-.9" />
    </svg>
  );
}
