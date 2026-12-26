# Code-push

**Version 1.8.0** · Chrome Manifest V3

Code-push detects accepted coding-platform submissions and organizes their solutions in a GitHub repository. It filters duplicate implementations and supports multiple named approaches per problem.

## Platform support

| Platform | Status |
|---|---|
| AlgoMaster | Supported |

Platform integrations live under `platforms/<platform-id>/`. Each platform owns its page bridge, content integration, platform data and integration tests. Shared GitHub synchronization, storage, popup UI, AST tooling and duplicate detection stay outside platform folders.

AlgoMaster problems retain the existing **Main Topic → Subtopic → Problem** layout in the destination repository.

## Repository layout

```text
Code-push/
├── analysis/                 # Shared fingerprints and approach detection
├── background/               # GitHub API, persistence and submission sync
├── platforms/
│   └── algomaster/
│       ├── content/          # AlgoMaster page bridge and content integration
│       ├── data/             # Static AlgoMaster curriculum mapping
│       └── tests/            # AlgoMaster-specific tests
├── popup/                    # Shared extension popup
├── icons/
├── scripts/                  # Shared build scripts
├── tests/                    # Shared/core tests
├── .github/workflows/
├── manifest.json
└── package.json
```

## Development setup

Requirements: Node.js and Chrome.

```bash
npm install
npm run build
```

The build bundles the pinned Python AST parser into `vendor/python-ast.mjs`. The generated file is ignored by Git.

To load the extension, open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select this repository's root folder.

## Tests

```bash
node tests/test-approach-detector.js
node tests/test-background-stats.js
node tests/test-background-sync.js
node tests/test-platform-routing.js
node tests/test-python-fingerprints.js
node platforms/algomaster/tests/test-curriculum-parser.js
node platforms/algomaster/tests/test-review-card-timer.js
node platforms/algomaster/tests/test-submission-classification.js
node platforms/algomaster/tests/test-submission-queue.js
node tests/test-release-metadata.js
``

## Submission destination

The extension can connect to GitHub and select an existing repository or create a new one. `coding-solutions` is the suggested default destination, not a source-code dependency. Submitted solutions keep the destination repository's existing platform/problem folder structure.

## Scope

- The current integration monitors accepted AlgoMaster DSA submissions.
- Only accepted submissions are synchronized.
- Code-push does not submit code to the coding platform.
- GitHub credentials remain in Chrome extension local storage.

## License

MIT. See [LICENSE](./LICENSE).
