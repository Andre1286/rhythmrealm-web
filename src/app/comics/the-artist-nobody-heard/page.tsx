import type { Metadata } from "next";
import { motionComicDescription, motionComicPath, motionComicTitle } from "@/lib/motionComic";
import { absoluteUrl } from "@/lib/seo";
import ComicPage from "./ComicPage";

const pageTitle = `${motionComicTitle} | Rhythm Realm Motion Comic`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: motionComicDescription,
  alternates: { canonical: motionComicPath },
  openGraph: {
    title: pageTitle,
    description: motionComicDescription,
    url: absoluteUrl(motionComicPath),
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: motionComicDescription,
  },
};

export default function Series() {
  return <ComicPage />;
}
