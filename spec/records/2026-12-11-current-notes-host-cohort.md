# Current Notes host cohort

Original File Explorer PR30 selected0.2.12 with API0.10.1, whose UI peer requires
at least0.2.9; Docs' development UI0.2.8 made that graph incompatible. The current
released cohort is API0.11.0, File Explorer0.2.13, UI0.2.11, Workspace0.4.18,
Search0.1.15, Markdown0.3.3 and Design Core0.16.0.

The public API and Core peer ranges add these host families and retain the
previously qualified API0.6/Core0.13 families. No runtime source changes are
planned. This is a reviewed host-cohort migration, not an automated minor-update
exception. The guard binds the original source, unchanged opt-in, exact input
and document bytes, derived facts and complete changed-path scope.

Before repair, `pnpm check:dependency-intake` fails once on the public peer
contract, and `pnpm exec vitest run --project unit scripts/host-cohort.test.mjs`
fails1 of4 because the live development versions are literal old snapshots.
The new graph already passes a strict frozen install and Svelte check with
zero errors/warnings. Qualification now passes all140 units,51 intake/cohort regressions, all4
specification lanes, check/build/publint, a strict frozen source install, all13
cold App-backed interaction/axe stories and the static Storybook build. Full and
production audits both report zero advisories. npm12.0.2 installs the local
archive with strict peers under both the current and previous host families.
Final-source hosted checks, protected merge and the next patch publication remain
pending. The local validation archive is not a published replacement for0.3.0.

Of193 dist files,192 are byte-identical to published0.3.0. The sole difference
is the theme-token fallback CSS already present in parent93cdc1a2, which adds
standard host theme variables beneath existing Docs tokens. This migration makes
no runtime source edits; the existing source and the new host graph are tested
through the public package and actual App-backed catalog.

Source parent:93cdc1a212a2a735fc3ef2323be80960c1f0d805.
Published Docs0.3.0 artifacts and tags remain immutable; the Changeset records
the next patch release intent after qualification.

Hosted quality exposed the separate pinned version-runtime guard still admitting
only Core0.13 development overrides. The recipe, Changesets CLI bytes and source
workspace digest remain unchanged. Requalification now names the already-tested
Core0.16.0 development coordinate and retains a patch-only0.16 series boundary.
The exact local runtime-policy regression adds selected-series coverage and
reproduces1 failure before repair. The one-time source transition scope includes
these two qualification inputs; canonical host contracts are unchanged.

The exact pinned guard command passes with unchanged runtime recipe/CLI bytes.
All14 focused runtime/binding cases and140 complete units pass with4 workers.
An unbounded concurrent run hit two5000ms canonical-intake test deadlines; both
exact cases and the full bounded run pass without changing deadlines/assertions.
The initial Node-test-runner attempt used the wrong runner for a Vitest file;
the corrected exact Vitest target records the meaningful before/after result.
