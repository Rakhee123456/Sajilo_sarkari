export default function Logo({ className = "logo-mark", size = 34 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="7" fill="#144636" />
      <path d="M11 9h10l6 6v16H11z" stroke="#e3b45c" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M21 9v6h6" stroke="#e3b45c" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M15.4 23.4l2.4 2.4 4.8-5.2" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="11" r="1.6" fill="#e3b45c" />
    </svg>
  );
}
