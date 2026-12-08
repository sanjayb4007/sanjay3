/**
 * Multicolour marks for the tools Maeosan connects to, drawn by hand on a
 * 48 x 48 grid. They follow each brand's published colours and shapes but
 * are not the official artwork; swap in the brands' own files before launch.
 */

type LogoProps = { size?: number; title: string };

function Frame({ size = 48, title, children }: LogoProps & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={title}>
      {children}
    </svg>
  );
}

export function GmailLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Gmail">
      <path fill="#4CAF50" d="M45 16.2l-5 2.75-5 4.75V40h7c1.66 0 3-1.34 3-3V16.2z" />
      <path fill="#1E88E5" d="M3 16.2l3.61 1.71L13 23.7V40H6c-1.66 0-3-1.34-3-3V16.2z" />
      <path fill="#E53935" d="M35 11.2L24 19.45 13 11.2 12 17l1 6.7 11 8.25 11-8.25 1-6.7z" />
      <path fill="#C62828" d="M3 12.3v3.9l10 7.5V11.2L9.88 8.86A4.3 4.3 0 0 0 7.3 8C4.92 8 3 9.92 3 12.3z" />
      <path fill="#FBC02D" d="M45 12.3v3.9l-10 7.5V11.2l3.12-2.34A4.3 4.3 0 0 1 40.7 8C43.08 8 45 9.92 45 12.3z" />
    </Frame>
  );
}

export function GoogleCalendarLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Google Calendar">
      <rect width="22" height="22" x="13" y="13" fill="#fff" />
      <path fill="#1E88E5" d="M25.68 20.92l1 1.44 1.59-1.15v8.35H30V18.62h-1.44z" />
      <path
        fill="#1E88E5"
        d="M22.94 23.75c.63-.58 1.02-1.37 1.02-2.25 0-1.75-1.54-3.17-3.42-3.17-1.6 0-2.97 1.01-3.33 2.45l1.66.42c.16-.66.87-1.15 1.67-1.15.94 0 1.71.65 1.71 1.44s-.77 1.44-1.71 1.44h-1v1.73h1c1.08 0 1.99.75 1.99 1.64 0 .9-.87 1.64-1.93 1.64-.96 0-1.78-.61-1.91-1.42L17 26.8c.26 1.64 1.81 2.87 3.6 2.87 2.01 0 3.64-1.51 3.64-3.37 0-1.02-.5-1.94-1.3-2.56z"
      />
      <path fill="#FBC02D" d="M34 42H14l-1-4 1-4h20l1 4z" />
      <path fill="#4CAF50" d="M38 35l4-1V14l-4-1-4 1v20z" />
      <path fill="#1E88E5" d="M34 14l1-4-1-4H9C7.34 6 6 7.34 6 9v25l4 1 4-1V14h20z" />
      <path fill="#E53935" d="M34 34v8l8-8z" />
      <path fill="#1565C0" d="M39 6h-5v8h8V9c0-1.66-1.34-3-3-3zM9 42h5v-8H6v5c0 1.66 1.34 3 3 3z" />
    </Frame>
  );
}

export function GoogleMeetLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Google Meet">
      <rect width="16" height="16" x="12" y="16" fill="#fff" transform="rotate(-90 20 24)" />
      <path fill="#1E88E5" d="M3 17v14l5 1 5-1V17l-5-1z" />
      <path fill="#4CAF50" d="M37 24v14c0 1.66-1.34 3-3 3H13l-1-5 1-5h14v-7l5-1z" />
      <path fill="#FBC02D" d="M37 10v14H27v-7H13l-1-5 1-5h21c1.66 0 3 1.34 3 3z" />
      <path fill="#1565C0" d="M13 31v10H6c-1.66 0-3-1.34-3-3v-7z" />
      <path fill="#E53935" d="M13 7v10H3z" />
      <path fill="#2E7D32" d="M38 24l-1 8.45L27 24l10-8.45z" />
      <path fill="#4CAF50" d="M46 10.11v27.78c0 .84-.98 1.31-1.63.78L37 32.45v-16.9l7.37-6.22c.65-.53 1.63-.06 1.63.78z" />
    </Frame>
  );
}

export function ZoomLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Zoom">
      <rect x="3" y="3" width="42" height="42" rx="12" fill="#0B5CFF" />
      <path fill="#fff" d="M11 18.5a3 3 0 0 1 3-3h12.5a4 4 0 0 1 4 4V30a3 3 0 0 1-3 3H15a4 4 0 0 1-4-4z" />
      <path fill="#fff" d="M32.5 21.6l5.3-3.9c.8-.6 1.9 0 1.9 1v10.6c0 1-1.1 1.6-1.9 1l-5.3-3.9z" />
    </Frame>
  );
}

export function CalendlyLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Calendly">
      <rect x="3" y="3" width="42" height="42" rx="12" fill="#006BFF" />
      <path
        fill="#fff"
        d="M30.2 28.6c-1.5 1.3-3.3 2.6-6.1 2.6h-.2c-2.1 0-3.9-.8-5.3-2.2-1.3-1.4-2-3.2-2-5.2s.7-3.8 2-5.2c1.4-1.4 3.2-2.2 5.3-2.2h.2c2.8 0 4.6 1.3 6.1 2.6l2.8-2.6c-2.2-2.3-5.2-3.9-8.9-3.9h-.2c-6.2 0-11.2 5-11.2 11.3s5 11.3 11.2 11.3h.2c3.7 0 6.7-1.6 8.9-3.9z"
      />
      <path fill="#7FD6FF" d="M33 16.4c.9 1.4 1.4 3 1.4 4.8h-3.7c-.2-.8-.6-1.5-1.1-2.2z" />
    </Frame>
  );
}

export function AircallLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="Aircall">
      <rect x="3" y="3" width="42" height="42" rx="12" fill="#00B388" />
      <path
        fill="#fff"
        d="M18.6 13.5c.7 0 1.3.4 1.6 1.1l1.6 3.9c.3.7.1 1.5-.5 2l-2 1.6a15 15 0 0 0 8.6 8.6l1.6-2c.5-.6 1.3-.8 2-.5l3.9 1.6c.7.3 1.1.9 1.1 1.6v3.3c0 1.3-1.1 2.3-2.4 2.2C21.6 35.9 12.1 26.4 11.1 15.9c-.1-1.3.9-2.4 2.2-2.4z"
      />
    </Frame>
  );
}

export function WhatsAppLogo(p: { size?: number }) {
  return (
    <Frame {...p} title="WhatsApp">
      <path fill="#25D366" d="M24 4C13 4 4 12.9 4 23.8c0 3.6 1 7 2.7 9.9L4 44l10.6-2.7c2.8 1.5 6 2.4 9.4 2.4 11 0 20-8.9 20-19.9S35 4 24 4z" />
      <path
        fill="#fff"
        d="M18.5 14.8c-.5-1.1-1-1.1-1.5-1.1h-1.3c-.4 0-1.2.2-1.8.8s-2.3 2.3-2.3 5.6 2.4 6.5 2.7 6.9c.3.4 4.6 7.4 11.4 10.1 5.7 2.2 6.8 1.8 8 1.7 1.2-.1 4-1.6 4.5-3.2.6-1.6.6-2.9.4-3.2-.2-.3-.6-.4-1.2-.7s-3.6-1.8-4.2-2c-.6-.2-1-.3-1.4.3-.4.6-1.6 2-1.9 2.4-.4.4-.7.5-1.3.2-.6-.3-2.6-1-5-3.1-1.8-1.6-3.1-3.6-3.4-4.2-.4-.6 0-.9.3-1.2.3-.3.6-.7.9-1 .3-.4.4-.6.6-1 .2-.4.1-.8 0-1.1-.2-.3-1.4-3.4-2-4.6z"
      />
    </Frame>
  );
}
