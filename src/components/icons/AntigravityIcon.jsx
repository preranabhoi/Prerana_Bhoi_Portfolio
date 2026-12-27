// Placeholder arch-shaped SVG icon for Antigravity IDE.
// TODO: Replace this SVG markup with the official Antigravity logo SVG.
function AntigravityIcon({ size = 36, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient
          id="antigravity-arch-gradient"
          x1="8"
          y1="40"
          x2="40"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4285f4" />
          <stop offset="50%" stopColor="#ea4335" />
          <stop offset="100%" stopColor="#fbbc04" />
        </linearGradient>
      </defs>
      {/* Smooth arch silhouette representing the placeholder logo */}
      <path
        d="M9 39C14.5 23 19 10 24 10C29 10 33.5 23 39 39C35.2 39 32.8 36.2 30.8 31.2C29.1 27 26.8 22 24 22C21.2 22 18.9 27 17.2 31.2C15.2 36.2 12.8 39 9 39Z"
        fill="url(#antigravity-arch-gradient)"
      />
    </svg>
  )
}

export default AntigravityIcon
