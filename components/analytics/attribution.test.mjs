import assert from "node:assert/strict";
import test from "node:test";

import { destination, entry } from "./attribution.ts";

const site = "https://octa.space";
const cube = "https://console.octa.space";
const page = new URL(site + "/de?utm_campaign=launch&ignored=secret");
const youtube = "https://www.youtube.com/watch?v=private";

test("keeps a public origin and original time across languages and preserves the calculator anchor", () => {
  const first = entry(page, youtube, 100);
  const ru = new URL(
    destination(new URL(site + "/ru"), page, cube, first, 120),
  );
  const previous = entry(ru, site + "/de", 125);
  const target = destination(
    new URL(cube + "/pulse#pulse-calc"),
    ru,
    cube,
    previous,
    130,
  );
  assert.equal(
    target,
    cube +
      "/pulse?utm_campaign=launch#octa_origin=youtube.com&landing=%2Fde&at=100&anchor=pulse-calc",
  );
});

test("keeps hand-tagged links and other sites untouched", () => {
  for (const href of [
    cube + "/?ref=team",
    site + "/terms",
    "https://console.octa.space.example",
    "http://console.octa.space",
    "mailto:user@example.org",
  ]) {
    assert.equal(
      destination(new URL(href), page, cube, entry(page, youtube, 100), 101),
      undefined,
    );
  }
});

test("drops internal, malformed and private hosts and paths, expires origin separately from source parameters", () => {
  for (const value of [
    "",
    "invalid",
    "file:///etc",
    "https://console.octa.space",
    "http://127.0.0.1",
    site,
  ]) {
    assert.equal(entry(page, value, 100).host, "");
  }
  assert.equal(entry(new URL(site + "/private/path"), youtube, 100), undefined);
  assert.equal(
    destination(new URL(cube), page, cube, entry(page, youtube, 100), 3800),
    cube + "/?utm_campaign=launch",
  );
});

test("does not trust an external link's origin fragment", () => {
  const url = new URL(site + "/#octa_origin=google.com&landing=%2Fde&at=100");
  assert.equal(entry(url, "", 120).host, "");
  assert.equal(entry(url, "invalid", 120).host, "");
  assert.deepEqual(entry(url, youtube, 120), {
    host: "youtube.com",
    landing: "/",
    at: 120,
  });
});

test("unmarked direct and campaign links keep different signals", () => {
  const plain = new URL(site);
  const tagged = new URL(
    site + "/?utm_source=google&utm_medium=cpc&gclid=abc&email=private",
  );
  const target = new URL(
    destination(
      new URL(cube + "/marketplace/apps?view=grid"),
      tagged,
      cube,
      entry(tagged, youtube, 100),
      150,
    ),
  );
  assert.equal(
    target.search,
    "?view=grid&utm_source=google&utm_medium=cpc&gclid=abc",
  );
  assert.equal(target.hash, "#octa_origin=youtube.com&landing=%2F&at=100");
  assert.equal(
    destination(new URL(cube), plain, cube, entry(plain, "", 100), 120),
    cube + "/#octa_origin=&landing=%2F&at=100",
  );
});

test("every page under app/ counts as an entry page", async () => {
  const { readdirSync } = await import("node:fs");
  const files = readdirSync(new URL("../../app", import.meta.url), { recursive: true });
  const paths = files
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith("/page.tsx") && !file.includes("[gpu]"))
    .flatMap((file) => {
      const path = "/" + file.replace(/\([^)]*\)\//g, "").replace(/\/?page\.tsx$/, "");
      return path.includes("[locale]")
        ? ["de", "it", "ru", "uk", "zh"].map((l) => path.replace("[locale]", l))
        : [path];
    });
  for (const path of paths) {
    const url = new URL(path.replace(/\/$/, "") || "/", "https://octa.space");
    assert.equal(entry(url, "", 100)?.landing, url.pathname, `add ${url.pathname} to LANDINGS`);
  }
});
