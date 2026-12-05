# Development audit repair

Source admission CI47549487109 failed the current full-graph audit. Exact local
reproduction found one low minimatch GHSA-3924-r96c-gp9w finding and zero
production findings. The bounded registry override now resolves11.0.10. The
same audit reports zero findings at every severity afterward.

Retire the active expired deepmerge/picomatch approval entries because those
findings are absent. Their historical records and original authorizing fields
remain unchanged. No ignore or authority transfer is added. The Node24 recipe,
CLI executable inputs and Core development selector are unchanged; rebind its
workspace digest with the exact pinned shared source utility. Complete source
checks, runtime guard, tests, build and Storybook run in GitHub CI.

The first hosted unit run passed114 and failed2 historical-policy assertions.
Their original exact decision and workspace inputs are now frozen as explicit
fixtures; all original advisory, source, authority, expiry and blocked-outcome
assertions remain. The current policy must additionally have zero approvals
and the changed workspace must not match the old authorization graph.
