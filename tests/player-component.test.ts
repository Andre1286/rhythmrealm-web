import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { preferredTrackIndex } from "../src/lib/player-preferences.ts";

type Node = { type: unknown; props: Record<string, unknown> };
const compiled = ts.transpileModule(
  readFileSync(new URL("../src/components/PlaylistAudioPlayer.tsx", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } },
).outputText;
const catalog = [
  { id: "coming-over-yesterday", title: "Coming Over Yesterday", src: "/audio/coming-over-yesterday.mp3" },
  { id: "track-1", title: "Do You Ever Wonder?", src: "/audio/do-you-ever-wonder.mp3" },
  { id: "find-your-way", title: "Find Your Way", src: "/audio/Find-Your-Way-Andre-Washington.mp3" },
];

function nodes(value: unknown): Node[] {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (!value || typeof value !== "object" || !("props" in value)) return [];
  const node = value as Node;
  return [node, ...nodes(node.props.children)];
}

function player(saved: string | null = null) {
  const slots: unknown[] = [];
  const effects: Array<() => void | (() => void)> = [];
  const cleanups: Array<() => void> = [];
  let cursor = 0;
  let plays = 0;
  let resolveFetch!: (value: Response) => void;
  let rejectFetch!: (reason: Error) => void;
  const pending = new Promise<Response>((resolve, reject) => { resolveFetch = resolve; rejectFetch = reject; });
  const audio = { pause() {}, load() {}, async play() { plays++; } };
  const react = {
    useState<T>(initial: T) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = initial;
      return [slots[index], (value: T) => { slots[index] = value; }];
    },
    useRef<T>(initial: T) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = { current: initial };
      return slots[index];
    },
    useMemo<T>(factory: () => T) { cursor++; return factory(); },
    useCallback<T>(callback: T) { cursor++; return callback; },
    useEffect(effect: () => void | (() => void)) {
      const index = cursor++;
      if (!(index in slots)) { slots[index] = true; effects.push(effect); }
    },
  };
  const jsx = (type: unknown, props: Record<string, unknown>) => {
    if (type === "audio") (props.ref as { current: unknown }).current = audio;
    return { type, props };
  };
  const imports: Record<string, unknown> = {
    react,
    "react-dom": { flushSync: (callback: () => void) => callback() },
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "fragment" },
    "@/lib/player-preferences": {
      preferredTrackIndex: (tracks: { id: string }[]) => preferredTrackIndex(tracks, () => saved),
      rememberTrack: (id: string) => { saved = id; },
    },
  };
  const exported = {} as { default: () => Node };
  new Function("require", "exports", "fetch", "document", compiled)(
    (name: string) => { assert.ok(Object.hasOwn(imports, name), name); return imports[name]; },
    exported,
    () => pending,
    { addEventListener() {}, removeEventListener() {} },
  );
  let tree: Node;
  const render = () => { cursor = 0; tree = exported.default(); return tree; };
  render();
  for (const effect of effects.splice(0)) { const cleanup = effect(); if (cleanup) cleanups.push(cleanup); }
  return {
    render,
    audio: () => nodes(render()).find((node) => node.type === "audio")!,
    get plays() { return plays; },
    get saved() { return saved; },
    select(title: string) {
      const button = nodes(render()).find((node) => node.props["aria-label"] === `Select ${title}`);
      assert.ok(button);
      (button.props.onClick as () => void)();
    },
    async load(data: unknown = catalog, status = 200) {
      resolveFetch(new Response(JSON.stringify(data), { status }));
      await new Promise((resolve) => setImmediate(resolve));
      render();
    },
    async fail() { rejectFetch(new Error("Offline")); await new Promise((resolve) => setImmediate(resolve)); render(); },
    unmount() { cleanups.forEach((cleanup) => cleanup()); },
  };
}

test("actual player selects Find Your Way before and after catalog loading, without autoplay", async () => {
  const p = player();
  assert.match(String(p.audio().props.src), /Find-Your-Way/);
  await p.load();
  assert.match(String(p.audio().props.src), /Find-Your-Way/);
  assert.equal(p.plays, 0);
  assert.equal(p.audio().props.autoPlay, undefined);
  assert.equal(p.render().props.hidden, true);
});

test("actual player restores a returning selection without autoplay or opening the player", async () => {
  const p = player("track-1");
  await p.load();
  assert.equal(p.audio().props.src, "/audio/do-you-ever-wonder.mp3");
  assert.equal(p.plays, 0);
  assert.equal(p.render().props.hidden, true);
});

test("actual player remembers an explicit selection and restores it on a later visit", async () => {
  const p = player();
  await p.load();
  p.select("Coming Over Yesterday");
  assert.equal(p.saved, "coming-over-yesterday");
  const returning = player(p.saved);
  await returning.load([...catalog].reverse());
  assert.equal(returning.audio().props.src, "/audio/coming-over-yesterday.mp3");
  assert.equal(returning.plays, 0);
});

test("late catalog success, HTTP failure, and network failure cannot reset an early choice", async () => {
  for (const result of ["success", "http-error", "offline"]) {
    const p = player();
    p.select("Coming Over Yesterday");
    if (result === "offline") await p.fail();
    else await p.load(catalog, result === "http-error" ? 503 : 200);
    assert.equal(p.audio().props.src, "/audio/coming-over-yesterday.mp3", result);
    assert.equal(p.saved, "coming-over-yesterday");
  }
});

test("failed or invalid catalogs retain a complete fallback and restore a known saved ID", async () => {
  for (const data of [null, [], [{ id: "broken" }], { tracks: catalog }]) {
    const p = player("track-1");
    await p.load(data);
    assert.equal(p.audio().props.src, "/audio/do-you-ever-wonder.mp3");
    assert.equal(p.plays, 0);
  }
  const offline = player();
  await offline.fail();
  assert.match(String(offline.audio().props.src), /Find-Your-Way/);
});

test("an unmounted player ignores a late catalog result", async () => {
  const p = player("track-1");
  p.unmount();
  await p.load();
  assert.match(String(p.audio().props.src), /Find-Your-Way/);
});
