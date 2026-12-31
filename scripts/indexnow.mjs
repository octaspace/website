// Tells Bing (and other IndexNow engines) about every URL in the live sitemap.
// Run after a deploy: node scripts/indexnow.mjs
const host = "octa.space";
const key = "823920870e9884c4eb041a4e1957dffb";

const sitemap = await fetch(`https://${host}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the sitemap");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(response.status, `${urlList.length} URLs submitted`);
if (!response.ok) process.exit(1);
