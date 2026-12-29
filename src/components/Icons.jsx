export function ServiceIcon({ name }) {
  const props = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'seo':
      return (
        <svg {...props}>
          <rect x="3" y="12" width="4.5" height="9" rx="1" fill="#0078FF" />
          <rect x="9.75" y="4" width="4.5" height="17" rx="1" fill="#0078FF" />
          <rect x="16.5" y="8" width="4.5" height="13" rx="1" fill="#0078FF" />
        </svg>
      )
    case 'ppc':
      return (
        <svg {...props}>
          <path
            d="M7 3L18.5 13.4L12.8 14.3L15.1 20.1L12.2 21.2L9.9 15.4L6.2 19L7 3Z"
            fill="#0078FF"
          />
        </svg>
      )
    case 'social':
      return (
        <svg {...props}>
          <circle cx="14.5" cy="7.5" r="4.5" fill="#0078FF" />
          <circle cx="7.2" cy="14.2" r="3" fill="#0078FF" />
          <circle cx="15" cy="17.8" r="2.3" fill="#0078FF" />
        </svg>
      )
    case 'content':
      return (
        <svg {...props}>
          <path
            d="M6.5 3.5H18C18.83 3.5 19.5 4.17 19.5 5V20C19.5 20.55 19.05 21 18.5 21H10.5V22.5L8.2 21.2L5.9 22.5V21H5.5C4.67 21 4 20.33 4 19.5V6C4 4.62 5.12 3.5 6.5 3.5Z"
            fill="#0078FF"
          />
          <rect x="7" y="6.8" width="1.6" height="1.6" rx="0.4" fill="#FFFFFF" />
          <rect x="7" y="10" width="1.6" height="1.6" rx="0.4" fill="#FFFFFF" />
          <rect x="7" y="13.2" width="1.6" height="1.6" rx="0.4" fill="#FFFFFF" />
          <path d="M5.8 17.5H18V19H5.8V17.5Z" fill="#FFFFFF" />
        </svg>
      )
    case 'web':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#0078FF" />
          <rect x="3" y="7.8" width="18" height="1.8" fill="#FFFFFF" />
          <path
            d="M15.5 14H9.8L11.2 12.6L10.1 11.5L6.8 14.8L10.1 18.1L11.2 17L9.8 15.6H15.5V14Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'data':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#0078FF" />
          <path
            d="M6.5 15.2L10.2 11.5L13 13.7L17.4 9.2M17.4 9.2H14.4M17.4 9.2V12.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'endToEnd':
      return (
        <svg {...props}>
          <path
            d="M11.2 3C7.2 3 4.3 6 4.3 9.7C4.3 12 5.4 13.9 7 15.1V19.5C7 20.3 7.7 21 8.5 21H14.5C15.3 21 16 20.3 16 19.5V17H17.2C18.1 17 18.8 16.3 18.8 15.4V13.4L20.3 12.6C20.8 12.3 20.9 11.7 20.6 11.2L18.5 8C17.8 4.9 14.9 3 11.2 3Z"
            fill="#0078FF"
          />
          <path
            d="M11 7.2V12.8M8.2 10H13.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'video':
      return (
        <svg {...props}>
          <rect x="3" y="4.5" width="18" height="15" rx="2" fill="#0078FF" />
          <rect x="5" y="6.8" width="2" height="2" rx="0.4" fill="#FFFFFF" />
          <rect x="5" y="11" width="2" height="2" rx="0.4" fill="#FFFFFF" />
          <rect x="5" y="15.2" width="2" height="2" rx="0.4" fill="#FFFFFF" />
          <rect x="17" y="6.8" width="2" height="2" rx="0.4" fill="#FFFFFF" />
          <rect x="17" y="11" width="2" height="2" rx="0.4" fill="#FFFFFF" />
          <rect x="17" y="15.2" width="2" height="2" rx="0.4" fill="#FFFFFF" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...props}>
          <path
            d="M10.5 3L12.6 8.4L18 10.5L12.6 12.6L10.5 18L8.4 12.6L3 10.5L8.4 8.4L10.5 3Z"
            fill="#0078FF"
          />
          <path
            d="M18.2 14L19.1 16.4L21.5 17.3L19.1 18.2L18.2 20.6L17.3 18.2L14.9 17.3L17.3 16.4L18.2 14Z"
            fill="#0078FF"
          />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...props}>
          <path
            d="M13.5 2.5L5.5 13H11.5L10.5 21.5L18.5 11H12.5L13.5 2.5Z"
            fill="#0078FF"
          />
        </svg>
      )
    case 'shield':
      return (
        <svg {...props}>
          <path
            d="M12 2.5L4.5 5.8V11.6C4.5 16.4 7.7 20.8 12 22C16.3 20.8 19.5 16.4 19.5 11.6V5.8L12 2.5Z"
            fill="#0078FF"
          />
          <path
            d="M8.8 12.1L11 14.3L15.4 9.9"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'visualSearch':
      return (
        <svg {...props}>
          <rect x="5" y="3" width="13.5" height="18" rx="1.6" fill="#0078FF" />
          <circle cx="13.2" cy="14.2" r="3.4" stroke="#FFFFFF" strokeWidth="1.9" />
          <path
            d="M15.8 16.8L18.2 19.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}

export function QuoteIcon() {
  return (
    <svg width="62" height="53" viewBox="0 0 62 53" fill="none" aria-hidden="true">
      <path
        d="M0 0H26.2V26.2C26.2 42.6 17.5 51.2 1.8 53V42.4C9.7 40.8 13.4 36.2 14 28.4H0V0ZM35.8 0H62V26.2C62 42.6 53.3 51.2 37.6 53V42.4C45.5 40.8 49.2 36.2 49.8 28.4H35.8V0Z"
        fill="#0078FF"
      />
    </svg>
  )
}

export function ArrowLeftIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 12H5M5 12L11 6M5 12L11 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowRightIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 6L8 10.5L12.5 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg width="26" height="28" viewBox="0 0 26 28" fill="none" aria-hidden="true">
      <path
        d="M4 2.8C4 1.6 5.3 0.9 6.3 1.5L23.5 12.7C24.4 13.3 24.4 14.7 23.5 15.3L6.3 26.5C5.3 27.1 4 26.4 4 25.2V2.8Z"
        fill="#4A2E20"
      />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 6.5C3 5.67 3.67 5 4.5 5H19.5C20.33 5 21 5.67 21 6.5V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5Z"
        fill="#000C19"
      />
      <path
        d="M4.2 6.8L12 12.6L19.8 6.8"
        stroke="#EAF3FE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8C8.06 13.66 10.34 15.94 13.2 17.4L15.4 15.2C15.68 14.92 16.08 14.84 16.42 14.96C17.54 15.34 18.75 15.54 20 15.54C20.55 15.54 21 15.99 21 16.54V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.6 10.8Z"
        fill="#000C19"
      />
    </svg>
  )
}

export function SocialIcon({ name }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'x':
      return (
        <svg {...props}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...props}>
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...props}>
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
        </svg>
      )
    case 'pinterest':
      return (
        <svg {...props}>
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.87 0-3.15 2.29-6.05 6.6-6.05 3.47 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg {...props}>
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.01c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.15-.2-1.19-1.58-1.19-3.01s.75-2.14 1.02-2.43c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...props}>
          <path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.67 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.96 3.9 2.42 7.15 2.27 8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52.01-4.76.07-2.29.1-3.35 1.18-3.45 3.45-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.1 2.27 1.16 3.35 3.45 3.45 1.24.06 1.61.07 4.76.07 3.15 0 3.52-.01 4.76-.07 2.28-.1 3.35-1.18 3.45-3.45.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.1-2.27-1.17-3.35-3.45-3.45-1.24-.06-1.61-.07-4.76-.07Zm0 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 1.8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.05-3.2a1.12 1.12 0 1 1 0 2.24 1.12 1.12 0 0 1 0-2.24Z" />
        </svg>
      )
    default:
      return null
  }
}
