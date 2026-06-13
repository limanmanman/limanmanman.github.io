import { Link } from 'react-router-dom'
import { profile } from '@/data/profile'
import { ROUTES } from '@/constants/routes'
import { SocialIcon } from '@/components/ui/SocialIcon'

const footerLinks = [
  { label: '首页', path: ROUTES.HOME },
  { label: '关于我', path: `/${ROUTES.ABOUT}` },
  { label: '作品', path: `/${ROUTES.PROJECTS}` },
  { label: '联系我', path: `/${ROUTES.CONTACT}` },
]

const socialIcons = [
  { name: 'github' as const, href: profile.social.github, label: 'GitHub' },
  { name: 'linkedin' as const, href: profile.social.linkedin, label: 'LinkedIn' },
  { name: 'twitter' as const, href: profile.social.twitter, label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Link
              to={ROUTES.HOME}
              className="font-display text-2xl tracking-tight text-foreground"
            >
              Portfolio<span className="gradient-text">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>
            <div className="mt-6 flex gap-3">
              {socialIcons.map(({ name, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-200 hover:border-accent/30 hover:text-accent hover:shadow-md"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              导航
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted-foreground/60">
            Built with React + Vite
          </p>
        </div>
      </div>
    </footer>
  )
}
