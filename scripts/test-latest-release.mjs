/** Which releases the app may announce. Offline; publishers' data is untrusted. */
import assert from "node:assert/strict";
import { describeLatestRelease } from "./lib/latest-release.mjs";

const repository = "https://github.com/someone/my-addon";
const describe = ({ release, manifest, ...rest } = {}) =>
  describeLatestRelease({
    repository,
    release: {
      tag_name: "v1.2.0",
      html_url: `${repository}/releases/tag/v1.2.0`,
      published_at: "2026-12-20T10:00:00Z",
      draft: false,
      prerelease: false,
      assets: [{ name: "my-addon.zip" }],
      body: "notes",
      ...release,
    },
    manifest: { version: "1.2.0", minWealthfolioVersion: "3.7.0", ...manifest },
    ...rest,
  });

assert.deepEqual(describe(), {
  release: {
    version: "1.2.0",
    url: `${repository}/releases/tag/v1.2.0`,
    publishedAt: "2026-12-20T10:00:00.000Z",
    minWealthfolioVersion: "3.7.0",
  },
});

// Tags without a "v", other casing in the address, and build metadata are fine.
assert.equal(describe({ release: { tag_name: "1.2.0" } }).release.version, "1.2.0");
assert.ok(describe({ release: { html_url: "https://github.com/Someone/My-Addon/x" } }).release);
assert.ok(describe({ manifest: { version: "1.2.0+8dd6a6a" } }).release);
assert.equal(
  describe({ release: { tag_name: "v1.2.0+5" } }).release.url,
  `${repository}/releases/tag/v1.2.0%2B5`,
);
// A minimum version that is not one is left out, not passed on.
assert.ok(!("minWealthfolioVersion" in describe({ manifest: { minWealthfolioVersion: "<b>" } }).release));

for (const [change, reason] of [
  [{ release: { tag_name: "v1.2.0-beta.1" } }, /not a stable version/],
  [{ release: { tag_name: "latest" } }, /not a stable version/],
  [{ release: { tag_name: "../../evil" } }, /not a stable version/],
  [{ release: { prerelease: true } }, /not a stable version/],
  [{ release: { assets: [{ name: "source.tar.gz" }] } }, /no zip/],
  [{ release: { html_url: "https://github.com/other/my-addon/x" } }, /moved to other\/my-addon/],
  [{ manifest: { version: "1.1.0" } }, /manifest for 1\.1\.0/],
  [{ repository: "https://evil.example/someone/my-addon" }, /no GitHub repository/],
]) {
  const result = describe(change);
  assert.equal(result.release, undefined);
  assert.match(result.reason, reason);
}
assert.match(describeLatestRelease({ repository, release: null }).reason, /no published release/);

console.log("latest release tests passed");
