<div align="center">
  <h1>
    <img src="https://github.com/rifulgoyal/Hosting-links/blob/main/63ad629e-2a1e-40ca-a791-f44f49facd9a.png" alt="Code-push Logo" align="absmiddle" />
    Code-push
  </h1>
  <h3>Version 1.8.0· Chrome Manifest V3</h3>
</div>




Code-push detects accepted coding-platform submissions and organizes their solutions in a GitHub repository. It filters duplicate implementations and supports multiple named approaches per problem.

## Extension Download 📥⬇️
[![GitHub release](https://shields.io/github/v/release/rifulgoyal/Code-push)](https://github.com/rifulgoyal/Code-push/releases)

📦 **Direct Download:** [Code-push-v1.8.0.zip](https://github.com/rifulgoyal/Code-push/releases/download/v1.8.0/Code-push-v1.8.0.zip)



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
node tests/test-github-auth.js
node tests/test-background-sync.js
node tests/test-platform-routing.js
node tests/test-python-fingerprints.js
node platforms/algomaster/tests/test-curriculum-parser.js
node platforms/algomaster/tests/test-review-card-timer.js
node platforms/algomaster/tests/test-submission-classification.js
node platforms/algomaster/tests/test-submission-queue.js
node tests/test-release-metadata.js
``

## GitHub authentication

Code-push supports a GitHub Personal Access Token (PAT) and GitHub OAuth Device Flow. OAuth is recommended after the initial Client ID setup.

### Set up OAuth Device Flow

1. On GitHub, open **Settings → Developer settings → OAuth Apps** and click **New OAuth App** (or **Register a new application**).
2. Set **Application name** to `Code-push`.
3. Set **Homepage URL** to `https://github.com/rifulgoyal/Code-push`.
4. GitHub requires an **Authorization callback URL** when registering an OAuth App. Enter the same public Code-push repository URL, `https://github.com/rifulgoyal/Code-push`. Device Flow does not use this callback URL.
5. Select **Enable Device Flow** before registering the app.
6. Leave **Expire user access tokens** enabled when that option is shown. Code-push requests the `offline_access` scope and stores the refresh token so it can renew an expired access token.
7. Register the app and copy its **Client ID**. Do not copy or enter the Client Secret; Code-push never needs it.

In the Code-push popup, open **OAuth Device Flow**, paste the Client ID, and click **Continue with GitHub**. A separate authorization tab will show a one-time code. Open the GitHub verification page from that tab, sign in, enter the code, and approve the requested `repo` access. Return to the Code-push tab; it will detect approval and connect the account. The code expires after 15 minutes, so restart authorization if it expires.

The Client ID is a public identifier, not a secret. Access and refresh tokens are stored locally in browser extension storage. The access token is refreshed before expiry; if the refresh token itself expires or is revoked, connect GitHub again.

### Use a Personal Access Token instead

Create a GitHub **classic** Personal Access Token with the `repo` scope, paste it into the **Personal Access Token** tab, and click **Connect with Token**. Treat the token like a password: never commit it, share it, or paste it into an issue.

## Submission destination

The extension can connect to GitHub and select an existing repository or create a new one. `coding-solutions` is the suggested default destination, not a source-code dependency. Submitted solutions keep the destination repository's existing platform/problem folder structure.

## Scope

- The current integration monitors accepted AlgoMaster DSA submissions.
- Only accepted submissions are synchronized.
- Code-push does not submit code to the coding platform.
- GitHub credentials remain in Chrome extension local storage.

## License

MIT. See [LICENSE](./LICENSE).
