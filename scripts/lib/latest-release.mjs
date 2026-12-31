import { parseRepository } from "./github.mjs";

/** A stable version, with or without a leading "v". Build metadata is allowed. */
const STABLE_TAG = /^v?((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))(?:\+[0-9A-Za-z.-]+)?$/;
const PLAIN_VERSION = /^\d+\.\d+(?:\.\d+)?$/;

const withoutBuild = (version) => String(version ?? "").split("+")[0];

/**
 * What the app may announce for one listing, or the reason there is nothing.
 *
 * `release` and `manifest` (manifest.json at the release's tag) are written by
 * the publisher. Only a version, a tag, a date and a minimum app version are
 * kept, each checked; the release's own links and notes are left out.
 */
export function describeLatestRelease({ repository, release, manifest }) {
  const listed = parseRepository(repository ?? "");
  if (!listed) return { reason: "the listing has no GitHub repository" };
  if (!release) return { reason: "no published release" };

  // GitHub redirects a renamed or transferred repository. The new owner may be
  // someone else, so the listing has to be updated first.
  const [owner, repo] = new URL(release.html_url).pathname.slice(1).split("/");
  if (`${owner}/${repo}`.toLowerCase() !== `${listed.owner}/${listed.repo}`.toLowerCase()) {
    return { reason: `the repository moved to ${owner}/${repo}` };
  }

  const version = STABLE_TAG.exec(release.tag_name)?.[1];
  if (!version || release.draft || release.prerelease) {
    return { reason: `"${release.tag_name}" is not a stable version` };
  }
  if (!release.assets?.some((asset) => asset.name.toLowerCase().endsWith(".zip"))) {
    return { reason: `${version} has no zip to install` };
  }
  // The app compares with the manifest's version. If the two differ, it would
  // announce the same update again after the user installed it.
  if (withoutBuild(manifest?.version) !== version) {
    return { reason: `${version} contains a manifest for ${manifest?.version ?? "no version"}` };
  }

  const minimum = manifest.minWealthfolioVersion;
  return {
    release: {
      version,
      url: `https://github.com/${listed.owner}/${listed.repo}/releases/tag/${encodeURIComponent(release.tag_name)}`,
      publishedAt: new Date(release.published_at).toISOString(),
      ...(PLAIN_VERSION.test(minimum) ? { minWealthfolioVersion: minimum } : {}),
    },
  };
}
