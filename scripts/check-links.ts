import { RESOURCES } from "../src/data/resources";
import { PLATFORMS } from "../src/data/platforms";
import { CERTS } from "../src/data/certs";

const urls = [...new Set([...RESOURCES, ...PLATFORMS, ...CERTS].map((x) => x.url))];

async function check(url: string) {
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 link-check" } });
    const host = new URL(r.url).host;
    const moved = host !== new URL(url).host && host !== "consent.youtube.com";
    if (!r.ok || moved) console.log(`${r.status} ${url}${moved ? ` -> ${r.url}` : ""}`);
  } catch (e) {
    console.log(`ERR ${url} ${(e as Error).message}`);
  }
}

Promise.all(urls.map(check)).then(() => console.log(`${urls.length} liens testés.`));
