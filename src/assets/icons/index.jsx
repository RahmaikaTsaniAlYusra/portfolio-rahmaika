function Svg({ strokeWidth = 1.7, children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  )
}

export const HijabGirlIcon = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="#FDE8EE" stroke="#739E70" strokeWidth="2.8" />
    <path d="M14 54C14 38 17 16 32 16C47 16 50 38 50 54Z" fill="#4E1A1A" />
    <ellipse cx="32" cy="32" rx="10.5" ry="11.5" fill="#FDE0CE" />
    <path d="M22 27Q32 21 42 27Q39 20 32 20Q25 20 22 27Z" fill="#E87A98" />
    <circle cx="28" cy="32" r="1.5" fill="#3A1619" />
    <circle cx="36" cy="32" r="1.5" fill="#3A1619" />
    <ellipse cx="25.5" cy="35.2" rx="2.3" ry="1.2" fill="#F497AE" />
    <ellipse cx="38.5" cy="35.2" rx="2.3" ry="1.2" fill="#F497AE" />
    <path d="M29.5 37Q32 39.5 34.5 37" fill="none" stroke="#4E1A1A" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="43" cy="41" r="2.8" fill="#95C191" />
  </svg>
)

export const SparkleIcon = (p) => (
  <Svg {...p}>
    <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
  </Svg>
)

export const GlobeIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </Svg>
)

export const CodeIcon = (p) => (
  <Svg {...p}>
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
  </Svg>
)

export const LayersIcon = (p) => (
  <Svg {...p}>
    <path d="m12 2 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
  </Svg>
)

export const ShieldCheckIcon = (p) => (
  <Svg {...p}>
    <path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
)

export const AwardIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="5" />
    <path d="M8.5 12.5 7 21l5-3 5 3-1.5-8.5" />
  </Svg>
)

export const FileTextIcon = (p) => (
  <Svg {...p}>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" />
    <path d="M9 13h6M9 17h6" />
  </Svg>
)

export const HeadsetIcon = (p) => (
  <Svg {...p}>
    <path d="M4 13a8 8 0 0 1 16 0" />
    <path d="M19 13v4a2 2 0 0 1-2 2h-1" />
    <rect x="3" y="13" width="4" height="6" rx="1" />
    <rect x="17" y="13" width="4" height="6" rx="1" />
  </Svg>
)

export const UsersIcon = (p) => (
  <Svg {...p}>
    <circle cx="8" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M2 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path d="M14.5 15.2c2.6.3 4.5 2.4 4.5 5.1" />
  </Svg>
)

export const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
)

export const ArrowUpRightIcon = (p) => (
  <Svg {...p}>
    <path d="M7 17 17 7M9 7h8v8" />
  </Svg>
)

export const SunIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
)

export const MoonIcon = (p) => (
  <Svg {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </Svg>
)