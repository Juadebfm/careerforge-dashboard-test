const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M6 18 18 6M7 6h11v11',
  back: 'M20 12H5m6 6-6-6 6-6',
  terminal: 'M3 5h18v14H3zM7 9l3 3-3 3m5 0h5',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  lock: 'M6 10h12v11H6zM9 10V7a3 3 0 0 1 6 0v3m-3 5v2',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  eyeOff: 'm3 3 18 18M9 6.5a11 11 0 0 1 3-.5c6 0 10 6 10 6a17 17 0 0 1-3 3.5M6 8a18 18 0 0 0-4 4s4 6 10 6c1.5 0 3-.4 4-1',
  shield: 'm12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Zm-3 10 2 2 4-4',
  key: 'M16 8a4 4 0 1 0-6 3.5V20l2 2 2-2v-2l2-2v-4.5A4 4 0 0 0 16 8Zm-4 0h.01',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l3 2',
  message: 'M3 4h18v13H9l-6 4V4Zm5 7h.01m4 0h.01m4 0h.01',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2H4Z',
  dashboard: 'M3 3h7v7H3zM14 3h7v11h-7zM3 14h7v7H3zM14 18h7v3h-7z',
  jobs: 'M3 7h18v14H3zM8 7V4h8v3',
  book: 'M12 6C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2v15',
  folder: 'M2 5h8l2 3h10l-2 12H2z',
  coach: 'M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z',
  card: 'M2 5h20v14H2zM2 10h20m-16 5h4',
  search: 'M15 10a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-1 4 5 5',
  bell: 'M6 10a6 6 0 0 1 12 0v5l2 2H4l2-2v-5Zm4 10h4',
  calendar: 'M3 5h18v16H3zM7 2v5m10-5v5M3 10h18m-13 5h8',
  badge: 'm12 2 3 2 4 1 1 4 2 3-2 3-1 4-4 1-3 2-3-2-4-1-1-4-2-3 2-3 1-4 4-1 3-2Zm-4 10 3 3 5-5',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5',
  filter: 'M4 6h16M7 11h10m-7 5h4',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7h.01M12 11v6',
}

export default function Icon({ name, className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
      strokeLinejoin="round" className={`icon ${className}`}>
      <path d={paths[name]} />
    </svg>
  )
}

export function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 48 48">
      <path fill="#4285f4" d="M43.6 24.5c0-1.5-.1-2.9-.4-4.3H24v8.1h11a9.4 9.4 0 0 1-4.1 6.1v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
      <path fill="#34a853" d="M24 44c5.5 0 10.2-1.8 13.5-4.8l-6.6-5.1a12 12 0 0 1-17.9-6.5H6.2v5.3A20 20 0 0 0 24 44Z" />
      <path fill="#fbbc05" d="M13 27.6a12 12 0 0 1 0-7.2v-5.3H6.2a20 20 0 0 0 0 17.8l6.8-5.3Z" />
      <path fill="#ea4335" d="M24 11.9c3 0 5.6 1 7.7 3l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 6.2 15.1l6.8 5.3A12 12 0 0 1 24 12Z" />
    </svg>
  )
}
