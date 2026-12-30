import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { issuePath, issueTitle, motionComicIssues } from "@/lib/motionComic";
import { absoluteUrl } from "@/lib/seo";
import ComicPage from "../../ComicPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return motionComicIssues.map(({ number }) => ({ issue: String(number) }));
}

type Props = { params: Promise<{ issue: string }> };

async function resolveIssue({ params }: Props) {
  const { issue } = await params;
  return motionComicIssues.find(item => String(item.number) === issue) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const issue = await resolveIssue(props);
  const title = issueTitle(issue) + " | Rhythm Realm";
  const description = issue.synopsis;
  const url = absoluteUrl(issuePath(issue));
  const images = [{ url: absoluteUrl(issue.posterPath), alt: issueTitle(issue) }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website" },
    twitter: { title, description, images, card: "summary_large_image" },
  };
}

export default async function Watch(props: Props) {
  return <ComicPage selected={await resolveIssue(props)} />;
}
