


const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About us', href: '/about' },
  { label: 'Contact', href: '/contact' }
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'Behance', href: 'https://behance.net' }
]

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SocialIcon({ name }: { name: string }) {
  if (name === 'Behance') {
    return <span className="text-xl font-bold tracking-tight">Bē</span>
  }

  if (name === 'LinkedIn') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.2 18.5H5.25V9h2.95v9.5ZM6.72 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.03 10.8H15.8v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.54V9h2.82v1.3h.04c.39-.74 1.35-1.53 2.78-1.53 2.97 0 3.57 1.95 3.57 4.49v5.24Z" />
      </svg>
    )
  }

  if (name === 'Instagram') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5 6.3c4.7 2.9 8.2 7.1 10.4 12.5M3.2 11.1c5.5.4 10.2-.7 14.3-3.4M8.2 20.4c1-5.9 4.4-10.2 10-12.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-white px-5 py-6 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-9xl bg-(--text-color1) rounded-xs p-10">
        {/* Top section */}
        <div className="flex min-h-[220px] flex-col justify-between gap-10 pb-12 sm:flex-row">
          <a
            href="/"
            aria-label="Go to homepage"
            className="flex h-16 w-16 items-center justify-center rounded-md bg-white text-2xl font-medium text-black"
          >
            &lt;/&gt;
          </a>

          <div className="max-w-md">
            <p className="text-lg leading-relaxed text-white/90">
              We craft brand-driven, intelligent digital experiences at
              exceptional speed. All low and no-code.
            </p>

          </div>
        </div>

        <div className="border-t border-white/10" />

        {/* Links and social media */}
        <div className="grid gap-12 py-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold uppercase tracking-wide text-white/80">
              Navigation
            </p>

            <nav aria-label="Footer navigation" className="mt-8">
              <ul className="space-y-3">
                {navigationLinks.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-4xl font-light tracking-tight text-white/55 transition hover:text-white sm:text-5xl"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="text-lg font-semibold uppercase tracking-wide text-white/80">
              Follow us
            </p>

            <ul className="mt-8 flex items-center gap-4">
              {socialLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="text-white/50 transition hover:text-white"
                  >
                    <SocialIcon name={link.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10" />

        {/* Bottom section */}
        <div className="flex flex-col gap-3 pt-5 text-sm text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-1">
            <a href="/terms" className="underline underline-offset-2 hover:text-white">
              Terms and conditions
            </a>
            <span>&amp;</span>
            <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
              privacy policy
            </a>
          </div>

          <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}