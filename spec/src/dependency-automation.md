# Dependency automation

The source contract admits compatible registry patches across all active first-party
importers. Workspace links and repository-owned packages remain outside registry
preparation. Public peer contracts, frozen installation, audits and normal CI
remain independent gates. Historical Core-only fixtures retain their original
policy and complete negative regressions.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapis-notes/api` | `0.6.22` | `0.6.22` |
| `package.json` (devDependencies) | `@lapis-notes/file-explorer` | `0.2.8` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/markdown` | `0.3.2` | `0.3.2` |
| `package.json` (devDependencies) | `@lapis-notes/search` | `0.1.12` | `0.1.12` |
| `package.json` (devDependencies) | `@lapis-notes/ui` | `0.2.8` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/workspace` | `0.4.6` | `0.4.6` |
| `package.json` (devDependencies) | `@lapismd/design-core` | `0.13.7` | `0.13.7` |
| `package.json` (devDependencies) | `@lapismd/mira` | `0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/mira-editor` | `~0.0.5` | `0.0.5` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (peerDependencies) | `@lapis-notes/api` | `^0.6.6` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/design-core` | `^0.13.4` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/mira` | `~0.2.0` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/mira-editor` | `~0.0.5` | Peer support |

Manifest, peer and integrity facts SHA256: `a35da65ebd2c509657287901c81c109b33b6053a3decd467b577982ae074da47`.

<!-- dependency-intake:framework-registry:end -->
