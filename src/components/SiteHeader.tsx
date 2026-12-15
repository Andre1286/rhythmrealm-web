import { INSIDERS_BUTTON_LABEL, INSIDERS_SIGNUP_HREF } from "@/lib/insiders";
import Image from "next/image";

import RhythmRealmLink from "@/components/RhythmRealmLink";

const navLinks = [
  { href: "/music", label: "Music" },
  { href: "/comics/the-artist-nobody-heard", label: "Comic" },
  { href: "/blog", label: "Stories" },
  { href: "/about-andre-washington", label: "About" },
  { href: INSIDERS_SIGNUP_HREF, label: INSIDERS_BUTTON_LABEL },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-black/90 text-white backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 pt-3 pb-2 sm:gap-4 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
        <RhythmRealmLink href="/" target="_self" className="flex items-center gap-3">
          <Image
            src="/rhythm-realm-logo.png"
            alt="Rhythm Realm home"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-cyan-200/40 bg-black object-cover shadow-[0_0_18px_rgba(34,211,238,0.22)]"
            priority
          />
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.18em]">
              Rhythm Realm
            </span>
            <span className="block text-xs text-white/60">
              Official music home of Andre Washington
            </span>
          </span>
        </RhythmRealmLink>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center justify-between text-[13px] text-white/80 sm:justify-start sm:gap-2 sm:text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <RhythmRealmLink
                  href={link.href}
                  target="_self"
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-1.5 py-2 sm:min-h-0 sm:px-3 motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-100 ${
                    link.href === INSIDERS_SIGNUP_HREF
                      ? "max-sm:px-2.5 border-cyan-200/40 font-semibold text-cyan-100 hover:bg-cyan-100 hover:text-black"
                      : "border-transparent hover:border-white/20 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </RhythmRealmLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
