import InsiderCta from "@/components/InsiderCta";
import type { Metadata, ResolvingMetadata } from "next";
import type { ComponentProps } from "react";

import MusicTrackCard from "@/components/MusicTrackCard";
import RhythmRealmLink from "@/components/RhythmRealmLink";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const featuredTracks: ComponentProps<typeof MusicTrackCard>[] = [
  {
    id: "find-your-way",
    href: "/find-your-way",
    cover: "/find-your-way/find-your-way-andre-washington.jpg",
    coverAspect: "square",
    duration: "2:30",
    description: "A song of patient hope, missed moments, and enduring love from a distance.",
    buttonLabel: "Open Song Page",
  },
  {
    id: "coming-over-yesterday",
    duration: "3:23",
    href: "/blog/coming-over-yesterday",
    cover: "/coming-over-yesterday-cover.jpg",
    description:
      "Coming Over Yesterday is a soulful love song about showing up before you\u2019re even asked \u2014 being there with heart, timing, and devotion.",
    cta: "Discover more on RhythmRealm.net \u2014 Thank you for listening.",
    buttonLabel: "Read the Story",
  },
  {
    id: "trying-to-let-you-go",
    href: "/trying-to-let-you-go",
    cover: "/trying-to-let-you-go-cover.png",
    description:
      "A reflective song about the quiet reminders that remain when someone is gone and the difficult work of learning to move forward.",
    buttonLabel: "Open Song Page",
  },
  {
    id: "track-1",
    href: "/do-you-ever-wonder",
    cover: "/do-you-ever-wonder.png",
    description:
      "A reflective pop single about searching for a better way forward when the world feels divided.",
  },
  {
    id: "track-2",
    anchorId: "if-only-for-the-love",
    href: "/lyrics/if-only-for-the-love",
    buttonLabel: "Read Official Lyrics",
    cover: "/rhythm-realm-logo.png",
    description:
      "A Rhythm Realm track from Andre Washington with heart, melody, and direct-to-listener energy.",
  },
];

const pageMetadata: Metadata = {
  title: "Music",
  description:
    "Listen to Coming Over Yesterday, Do You Ever Wonder?, and more direct-to-listener releases from Rhythm Realm.",
  alternates: {
    canonical: "/music",
  },
};

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const parentMetadata = await parent;

  return {
    ...pageMetadata,
    openGraph: {
      ...parentMetadata.openGraph,
      url: "https://www.rhythmrealm.net/music",
    },
  };
}

export default function MusicPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <SiteHeader />

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
            Music
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Pop music with rhythm, soul, and real emotion.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/68 sm:text-lg">
            Rhythm Realm is the direct music home for Andre Washington. Listen
            here first, then go deeper into the lyrics, story, and creative notes.
          </p>
        </div>

        <div className="mt-12 grid gap-5">
          {featuredTracks.map((track) => (
            <MusicTrackCard key={track.id} {...track} labelAudio />
          ))}
        </div>

        <nav aria-label="Explore music and stories" className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <RhythmRealmLink href="/behind-the-music" target="_self" className="text-sm text-cyan-100 underline underline-offset-4 hover:text-white">
            Behind the Music
          </RhythmRealmLink>
        </nav>
        <InsiderCta className="mt-10 rounded-lg border border-cyan-200/20 bg-cyan-200/[0.06] p-6 sm:p-8" />
      </section>

      <SiteFooter />
    </main>
  );
}
