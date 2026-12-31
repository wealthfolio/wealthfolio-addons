/**
 * Writes the latest release of every community listing to one small file.
 *
 * wealthfolio.app reads that file to tell people about updates. It lives on the
 * `latest-releases` branch, written by a daily job, because it changes whenever
 * a publisher releases and nobody reviews it. Announcing a release says nothing
 * about its contents.
 *
 * Usage:
 *   node scripts/latest-releases.mjs --out latest-releases.json
 *   node scripts/latest-releases.mjs --out new.json --previous old.json
 */
import { writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { getAddonRecords, readJson } from "./lib/addon-records.mjs";
import { fetchFile, fetchLatestRelease, parseRepository } from "./lib/github.mjs";
import { describeLatestRelease } from "./lib/latest-release.mjs";

const { values } = parseArgs({
  options: { out: { type: "string" }, previous: { type: "string" } },
});
if (!values.out) {
  console.error("error: --out requires a value");
  process.exit(1);
}

const previous =
  values.previous && existsSync(values.previous) ? await readJson(values.previous) : { addons: {} };

const listings = (await getAddonRecords())
  .map((record) => record.metadata)
  .filter((metadata) => metadata.trust === "community");

async function latestRelease({ repository }) {
  const repo = parseRepository(repository ?? "");
  const release = repo && (await fetchLatestRelease(repo));
  const manifest = release && (await fetchFile(repo, "manifest.json", release.tag_name));
  return describeLatestRelease({
    repository,
    release,
    manifest: manifest ? JSON.parse(manifest) : null,
  });
}

const addons = {};
let failed = 0;
for (const metadata of listings.sort((a, b) => (a.id < b.id ? -1 : 1))) {
  const { id } = metadata;
  try {
    const { release, reason } = await latestRelease(metadata);
    if (release) addons[id] = release;
    console.log(`${id}: ${release?.version ?? `skipped, ${reason}`}`);
  } catch (error) {
    // Keep what was known.
    failed += 1;
    if (previous.addons[id]) addons[id] = previous.addons[id];
    console.error(`${id}: failed, ${error.message}`);
  }
}

await writeFile(values.out, `${JSON.stringify({ addons }, null, 2)}\n`);
console.log(`Wrote ${values.out}: ${Object.keys(addons).length} of ${listings.length} listings`);
// One unreadable repository is normal. All of them means GitHub or the token.
if (failed === listings.length) process.exit(1);
