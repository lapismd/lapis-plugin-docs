import { createHash } from "node:crypto";
import { isDeepStrictEqual as equal } from "node:util";

// Source-owned one-time review; no actor, environment or candidate policy opt-out.
const receipt = {
  sourceSha: "93cdc1a212a2a735fc3ef2323be80960c1f0d805",
  policy: "e0ba5f6069bc0733096035271e3a0cec4c8f2ddca6ab9905db084fe6edea11a5",
  old: "5e94d31b0cde7e151443a89af651a22d4ee16fc3f3d2c1c95aff1b06729e50f7",
  facts: "9c7269db9b213bc69707854138e48d6ec60c3f72d1cf2a055171b9b3dd8fad25",
  paths: [
    ".changeset/current-notes-host-cohort.md",
    ".github/versioning-runtime.json",
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "scripts/dependency-automation/check-workspace-intake.mjs",
    "scripts/dependency-automation/reviewed-notes-host-cohort.mjs",
    "scripts/dependency-automation/reviewed-notes-host-cohort.test.mjs",
    "scripts/fixtures/reviewed-notes-host-cohort.json.gz",
    "scripts/host-cohort.test.mjs",
    "scripts/versioning-runtime.test.mjs",
    "spec/records/2026-12-11-current-notes-host-cohort.md",
    "spec/src/dependency-automation.md",
    "spec/src/plugins/docs/index.md",
    "spec/src/spec-governance.md",
    "spec/src/verification.md",
  ],
  before: {
    "package.json":
      "0e0b5210f3d2d7b75a55f0d86824daf93d70a7f8dc83df3a9660a96f54c4b08c",
    "pnpm-workspace.yaml":
      "7b6ab95e8df6f3d22c66ca9749c5e125bbcb0808eea983a4cfc4e28d270bb1f5",
    "pnpm-lock.yaml":
      "555ba9da66a511ce937d5f2e0ae235a5977b0ae1194440b26d1569f6338635e5",
  },
  files: {
    "package.json":
      "355a9b87a3d60e57cfc8f7ac8909fa8232aeaffb5ec19c3645472822a8268417",
    "pnpm-workspace.yaml":
      "720449dd974fb7f7ab616feba81c4ae29caa4173c300f06bed7fd9e0da0400d3",
    "pnpm-lock.yaml":
      "044039f38777aded1b68a2c75619cc419134d612ce42fd7bb6a42922c723e514",
  },
  baseDocuments: {
    "spec/src/plugins/docs/index.md":
      "11535ea18a5ab29abf616cd725e375a1758664d3d33285ba8b984330b5bb5fe7",
    "spec/src/spec-governance.md":
      "cb1d4723aa4be3e88f545b0e6c92baad3f53ed15a6475215a39dbd045bb06a27",
    "spec/src/dependency-automation.md":
      "55b8f509c279b954b2ab1913e072fc46b8c393ebe396b52b5f3b809c4fd2c46f",
  },
  documents: {
    "spec/src/plugins/docs/index.md":
      "8d8fe4ddef6576de5d5cb8fcf1ce2e7fd281a3f49ed6dcd8ed0925c20da8098e",
    "spec/src/spec-governance.md":
      "b4115a3aa78a024575fef42637e43534927574cb216715901c21cf35ae4e2ff8",
    "spec/src/dependency-automation.md":
      "9b2f8d065ebd6ecb4ee226e56f95cbe8df3b58f8ec80aca5f3bdce9092031aba",
  },
};
const hash = (value) => createHash("sha256").update(value).digest("hex");

export function reviewedNotesHostCohort(data) {
  if (
    !data.changedFiles.includes(
      "scripts/dependency-automation/reviewed-notes-host-cohort.mjs",
    )
  )
    return false;
  const fail = () => {
    throw Error("Reviewed Notes host cohort binding mismatch");
  };
  if (
    data.sourceSha !== receipt.sourceSha ||
    typeof data.policyBytes !== "string" ||
    typeof data.basePolicyBytes !== "string" ||
    hash(data.policyBytes) !== receipt.policy ||
    hash(data.basePolicyBytes) !== receipt.policy ||
    hash(JSON.stringify(data.old)) !== receipt.old ||
    hash(JSON.stringify(data.facts)) !== receipt.facts ||
    !equal([...data.changedFiles].sort(), receipt.paths)
  )
    fail();
  for (const field of ["before", "files", "baseDocuments", "documents"])
    for (const [path, digest] of Object.entries(receipt[field]))
      if (
        typeof data[field]?.[path] !== "string" ||
        hash(data[field][path]) !== digest
      )
        fail();
  return true;
}
