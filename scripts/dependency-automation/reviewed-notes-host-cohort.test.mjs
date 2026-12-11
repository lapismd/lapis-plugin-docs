import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { expect, it } from "vitest";
import { verifyWorkspaceTransition } from "./check-workspace-intake.mjs";
import { verifyCanonicalIntake, policyPath } from "./workspace-facts.mjs";

const fixture = JSON.parse(
  gunzipSync(
    readFileSync(
      new URL(
        "../fixtures/reviewed-notes-host-cohort.json.gz",
        import.meta.url,
      ),
    ),
  ),
);
const fresh = () => structuredClone(fixture);

it("admits only the exact reviewed current-Notes host migration", () => {
  const data = fresh();
  const before = structuredClone(data);
  const facts = verifyCanonicalIntake({
    read: (path) =>
      path === policyPath
        ? data.policyBytes
        : (data.files[path] ?? data.documents[path]),
  }).facts;
  expect(facts).toEqual(data.facts);
  expect(
    facts.manifests["package.json"].devDependencies["@lapis-notes/api"].version,
  ).toBe("0.11.0");
  expect(() => verifyWorkspaceTransition(data)).not.toThrow();
  expect(data).toEqual(before);
});

for (const [name, mutate] of [
  [
    "another source parent",
    (data) => {
      data.sourceSha = "f".repeat(40);
    },
  ],
  [
    "an absent explicit review",
    (data) => {
      data.changedFiles = data.changedFiles.filter(
        (path) => !path.endsWith("reviewed-notes-host-cohort.mjs"),
      );
    },
  ],
  [
    "extra source scope",
    (data) => {
      data.changedFiles.push("src/index.ts");
    },
  ],
  [
    "changed source opt-in",
    (data) => {
      data.policyBytes += "\n";
    },
  ],
  [
    "changed original manifest",
    (data) => {
      data.before["package.json"] += "\n";
    },
  ],
  [
    "changed candidate lock",
    (data) => {
      data.files["pnpm-lock.yaml"] += "\n";
    },
  ],
  [
    "changed public peer contracts",
    (data) => {
      const manifest = JSON.parse(data.files["package.json"]);
      manifest.peerDependencies["@lapis-notes/api"] = "*";
      data.files["package.json"] = JSON.stringify(manifest);
    },
  ],
  [
    "forged derived registry facts",
    (data) => {
      data.facts.manifests["package.json"].devDependencies[
        "@lapis-notes/api"
      ].version = "99.0.0";
    },
  ],
  [
    "unreviewed canonical prose",
    (data) => {
      data.documents[Object.keys(data.documents)[0]] += "Unreviewed prose";
    },
  ],
  [
    "unreviewed canonical parent",
    (data) => {
      data.baseDocuments[Object.keys(data.baseDocuments)[0]] +=
        "Unreviewed parent";
    },
  ],
])
  it(`rejects ${name}`, () => {
    const data = fresh();
    mutate(data);
    expect(() => verifyWorkspaceTransition(data)).toThrow();
  });
