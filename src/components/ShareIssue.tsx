"use client";

import { useRef, useState } from "react";

type Props = { title: string; url: string };

const action = "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-cyan-200/30 px-4 py-3 text-sm font-semibold text-cyan-100 hover:bg-cyan-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200";

export default function ShareIssue({ title, url }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [native, setNative] = useState(false);
  const [message, setMessage] = useState("");
  const data = { title, url };
  const link = encodeURIComponent(url);
  const destinations = [
    ["Facebook", "https://www.facebook.com/sharer/sharer.php?u=" + link],
    ["X", "https://twitter.com/intent/tweet?text=" + encodeURIComponent(title) + "&url=" + link],
    ["WhatsApp", "https://wa.me/?text=" + encodeURIComponent(title + " " + url)],
    ["Email", "mailto:?subject=" + encodeURIComponent(title) + "&body=" + link],
  ];

  function open() {
    setMessage("");
    setNative(typeof navigator.share === "function" && (!navigator.canShare || navigator.canShare(data)));
    dialog.current?.showModal();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Issue link copied.");
    } catch {
      input.current?.focus();
      input.current?.select();
      setMessage("Select Copy on your device, or press Ctrl+C or Command+C.");
    }
  }

  async function share() {
    setMessage("");
    try {
      await navigator.share(data);
      dialog.current?.close();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Sharing unavailable. Copy the link or choose another option.");
      }
    }
  }

  return (
    <div className="mt-4">
      <button type="button" className={action + " bg-cyan-200/5"} onClick={open}
        aria-haspopup="dialog" aria-label={"Share This Issue — " + title}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
          <path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>
        </svg>
        Share This Issue
      </button>
      <dialog ref={dialog} aria-label={"Share " + title}
        className="fixed inset-0 m-auto max-h-[88dvh] w-[min(92vw,26rem)] overflow-y-auto rounded-2xl border border-white/20 bg-[#0b1114] p-5 text-white backdrop:bg-black/80">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-semibold">Share This Issue</h3>
          <button type="button" className={action} onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <p className="my-4 text-sm text-white/80">{title}</p>
        {native && <button type="button" className={action + " mb-2 w-full"} onClick={share}>Share via device</button>}
        <div className="grid grid-cols-2 gap-2">
          {destinations.map(([name, href]) => (
            <a key={name} className={action} href={href} target={name === "Email" ? undefined : "_blank"} rel="noopener noreferrer">{name}</a>
          ))}
        </div>
        <input aria-label="Direct issue link" value={url} readOnly ref={input} onFocus={e => e.target.select()}
          className="mt-5 min-h-11 w-full rounded-lg border border-white/20 bg-black px-3 text-base text-white/80"/>
        <button type="button" className={action + " mt-2 w-full bg-cyan-100 !text-black hover:bg-white"} onClick={copy}>Copy link</button>
        <p role="status" className="mt-2 min-h-5 text-sm text-cyan-100">{message}</p>
      </dialog>
    </div>
  );
}
