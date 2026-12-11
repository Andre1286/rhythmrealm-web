import type { Metadata } from "next";

import RhythmRealmLink from "@/components/RhythmRealmLink";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { INSIDERS_BUTTON_LABEL, INSIDERS_SIGNUP_HREF } from "@/lib/insiders";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

const songTitle = "If Only for the Love";
const artistName = "Andre Washington";
const lyricsPagePath = "/lyrics/if-only-for-the-love";
const listenPath = "/music#if-only-for-the-love";
const audioPath = "/audio/if-only-for-the-love-2026-master.mp3";
const logoPath = "/rhythm-realm-logo.png";
const seoTitle = "If Only for the Love Lyrics — Andre Washington | Rhythm Realm";
const seoDescription =
  "Read the official If Only for the Love lyrics by Andre Washington, then listen to the song on RhythmRealm.net.";

// Locked lyrics supplied and approved by Andre Washington on December 10, 2026.
// Preserve all wording, punctuation, line breaks, section labels, and order.
const lyricSections = [
  {
    label: "Verse 1",
    lines: [
      "Do you ever wonder if love is blind?",
      "And do you ever wonder if you're on my mind?",
      "I'm always thinking of ya every day",
      "And I always want it be that way",
    ],
  },
  {
    label: "Pre-Chorus",
    lines: [
      "Ever you could find the time",
      "If ever you could find the time",
      "Yeah, let it go",
      "I always should be here",
      "Let it show",
    ],
  },
  {
    label: "Chorus",
    lines: [
      "If only for the love",
      "If only for the time",
      "I always should be here with you and time",
    ],
  },
  {
    label: "Outro",
    lines: [
      "Do you ever wonder anyway?",
      "And do you ever wonder today?",
    ],
  },
] as const;

const lyricsText = lyricSections
  .map((section) => section.label + "\n" + section.lines.join("\n"))
  .join("\n\n");

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description: seoDescription,
  alternates: { canonical: lyricsPagePath },
  openGraph: {
    type: "website",
    title: seoTitle,
    description: seoDescription,
    url: absoluteUrl(lyricsPagePath),
    siteName: SITE_NAME,
    images: [{ url: logoPath, width: 1024, height: 1024, alt: "Rhythm Realm logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [logoPath],
  },
};

export default function IfOnlyForTheLoveLyricsPage() {
  const compositionId = absoluteUrl(lyricsPagePath) + "#composition";
  const recordingId = absoluteUrl(lyricsPagePath) + "#recording";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl(lyricsPagePath) + "#webpage",
        url: absoluteUrl(lyricsPagePath),
        name: seoTitle,
        description: seoDescription,
        inLanguage: "en-US",
        isPartOf: { "@id": absoluteUrl("/") + "#website" },
        mainEntity: { "@id": compositionId },
      },
      {
        "@type": "MusicComposition",
        "@id": compositionId,
        name: songTitle,
        lyrics: {
          "@type": "CreativeWork",
          "@id": absoluteUrl(lyricsPagePath) + "#lyrics",
          text: lyricsText,
          inLanguage: "en-US",
        },
        recordedAs: { "@id": recordingId },
      },
      {
        "@type": "MusicRecording",
        "@id": recordingId,
        name: songTitle,
        url: absoluteUrl(listenPath),
        byArtist: { "@type": "Person", name: artistName },
        recordingOf: { "@id": compositionId },
        audio: {
          "@type": "AudioObject",
          contentUrl: absoluteUrl(audioPath),
          encodingFormat: "audio/mpeg",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
            Official Lyrics
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            If Only for the Love Lyrics by Andre Washington
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/68 sm:text-lg">
            Read the official lyrics for &ldquo;If Only for the Love&rdquo; by
            Andre Washington, then listen to the song.
          </p>
          <nav aria-label="Explore If Only for the Love" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <RhythmRealmLink
              href={listenPath}
              target="_self"
              className="rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
            >
              Listen to the Song
            </RhythmRealmLink>
            <RhythmRealmLink
              href="/music"
              target="_self"
              className="rounded-lg border border-white/18 px-5 py-3 text-center text-sm font-semibold transition hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
            >
              More Music
            </RhythmRealmLink>
            <RhythmRealmLink
              href={INSIDERS_SIGNUP_HREF}
              target="_self"
              className="rounded-lg border border-cyan-200/30 px-5 py-3 text-center text-sm font-semibold text-cyan-100 transition hover:bg-cyan-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
            >
              {INSIDERS_BUTTON_LABEL}
            </RhythmRealmLink>
          </nav>
        </div>
      </section>

      <section id="lyrics" aria-labelledby="official-lyrics-heading" className="border-y border-white/10 bg-white/[0.035]">
        <div className="mx-auto w-full max-w-4xl px-6 py-14">
          <h2 id="official-lyrics-heading" className="text-3xl font-semibold tracking-tight">
            Official If Only for the Love Lyrics
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/68">
            Lyrics supplied and approved by Andre Washington.
          </p>
          <div className="mt-8 space-y-8 text-base leading-relaxed text-white/80 sm:text-lg">
            {lyricSections.map((section, index) => (
              <section key={section.label} aria-labelledby={"lyric-section-" + index}>
                <h3 id={"lyric-section-" + index} className="text-lg font-semibold text-cyan-100">
                  {section.label}
                </h3>
                <p className="mt-3 whitespace-pre-line">{section.lines.join("\n")}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
