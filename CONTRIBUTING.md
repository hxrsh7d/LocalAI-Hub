# Contributing

Thanks for contributing to **LocalAI Hub**!

LocalAI Hub is a local-first AI application designed to run models and services on the user's own machine. Contributions should prioritize reliability, security, portability, performance, and preserving existing functionality.

## Development Environment

### Prerequisites

- Node.js 22.x
- npm
- Git
- Python 3.x for supported workers/tools
- Windows, Linux, or macOS

The frontend uses the committed `package-lock.json`, so use `npm ci` rather than `npm install` when reproducing the project environment.

## Quick Start

### 1. Install frontend dependencies

```bash
cd app/frontend
npm ci
```

### 2. Start the LocalAI Hub server

From the project root:

```bash
PORT=1422 node scripts/server/serve.cjs
```

On Windows Command Prompt:

```cmd
set PORT=1422 && node scripts\server\serve.cjs
```

On PowerShell:

```powershell
$env:PORT=1422
node scripts/server/serve.cjs
```

The development server runs the API/backend on port `1422`.

### 3. Start the frontend

Open another terminal:

```bash
cd app/frontend
npm run dev
```

The Vite development UI is available at:

```text
http://localhost:12198
```

The Vite development server proxies API requests to the LocalAI Hub backend.

## Tests

Run the complete test suite from `app/frontend`:

```bash
npm test
```

The test suite uses Node.js' built-in test runner and covers LocalAI Hub's core server and security behavior.

You can also run the focused regression/security tests:

```bash
node --test ..\..\scripts\tests\model-kind.test.cjs ..\..\scripts\tests\issue-regressions.test.cjs ..\..\scripts\tests\security.test.cjs
```

Security tests exercise protections around areas such as:

- CSRF and request-origin validation
- Host validation
- path traversal
- SSRF protection
- authentication
- protected API routes
- network-mode security
- request limiting
- concurrency controls

Keep the full test suite green before submitting changes.

## Frontend Build

To verify the production frontend build:

```bash
cd app/frontend
npm run build
```

Do not commit generated build output unless the repository explicitly requires it.

## Development Guidelines

### Preserve Local-First Behavior

LocalAI Hub should remain local-only by default.

- Keep the default server bind on `127.0.0.1`.
- Do not expose the application to the network unless the feature explicitly requires it.
- Do not weaken authentication or request validation for convenience.
- Avoid introducing unnecessary external services or telemetry.
- Preserve offline/local operation wherever practical.

### Security

Security-sensitive code requires particular care.

Do not introduce:

- `Access-Control-Allow-Origin: *`
- unrestricted network exposure
- shell-string command execution
- unvalidated filesystem paths
- unsafe archive extraction
- unrestricted URL fetching
- authentication bypasses
- hard-coded credentials or access tokens

Prefer:

- `execFile()` / `spawn()` with argument arrays
- validated and bounded filesystem paths
- `pathInside()` checks where applicable
- explicit URL validation and SSRF protections
- authenticated access for protected network-mode APIs
- existing LocalAI Hub security utilities instead of duplicating security logic

If a change affects authentication, network exposure, downloads, archive extraction, model loading, or filesystem access, add or update regression tests.

## Model and Runtime Downloads

LocalAI Hub downloads selected runtime/backend components during setup.

When updating a pinned download:

1. Update the version and URL in the appropriate setup configuration.
2. Update the corresponding SHA-256 checksum in:

```text
scripts/config/checksums.txt
```

3. Update any matching runtime/download metadata such as:

```text
scripts/config/runtime-sha256.json
```

4. Update `IMAGE_BACKEND_DOWNLOADS` in:

```text
scripts/server/serve.cjs
```

5. Verify the download and checksum on the supported platforms.

Never add fabricated or unverified checksums.

## Models and Generated Data

Do **not** commit:

- AI model files
- `.gguf`
- `.safetensors`
- `.ckpt`
- `.bin`
- downloaded runtimes
- generated images/audio/video
- chat history
- user data
- temporary files
- local configuration containing secrets
- build artifacts

Keep development-generated data outside tracked source files.

In particular, do not add generated or downloaded content under `app/` unless it is intentionally part of the source tree.

## Backend and Worker Changes

LocalAI Hub can use multiple local AI backends and workers.

When modifying backend integration:

- Preserve existing model discovery and model-type detection.
- Keep backend startup failures understandable.
- Avoid blocking the main server unnecessarily.
- Handle missing optional runtimes gracefully.
- Do not assume a particular GPU is available.
- Preserve CPU fallback where supported.
- Keep platform-specific behavior isolated when possible.

Changes affecting llama.cpp, Stable Diffusion, Whisper, Kokoro, OpenVINO, CoreML, or other runtime integrations should be tested against the relevant configuration when available.

## Frontend Guidelines

The existing UI, navigation, layout, branding, and user workflows should remain stable unless a change intentionally modifies them.

When changing the frontend:

- Preserve existing routes and navigation.
- Avoid unnecessary redesigns.
- Keep loading, error, and empty states clear.
- Maintain accessibility.
- Avoid introducing unnecessary dependencies.
- Keep security-sensitive URL handling through the existing safe URL utilities.
- Verify both development and production builds.

## Cross-Platform Changes

LocalAI Hub supports Windows, Linux, and macOS.

When modifying platform-specific code:

- Test the affected platform when possible.
- Keep path handling platform-safe.
- Avoid assuming `/bin/sh`, PowerShell, or a particular shell unless required.
- Do not introduce Windows-only or Unix-only behavior into shared code.
- Preserve the existing launcher behavior.

Platform launchers include:

```text
windows.bat
linux.sh
mac.sh
```

Shell scripts should remain **LF** line endings.

`windows.bat` should remain **CRLF**.

These conventions are enforced through `.gitattributes`.

## Code Quality

Prefer small, focused changes over large unrelated refactors.

Before submitting a contribution:

- Remove unused code and imports.
- Avoid unnecessary dependencies.
- Keep error handling explicit.
- Preserve existing APIs unless a breaking change is intentional.
- Update documentation when behavior changes.
- Add regression tests for bug fixes.
- Verify security-sensitive changes separately.
- Test the affected feature manually when practical.

## Pull Requests

A good pull request should explain:

- What changed
- Why it changed
- Which components were affected
- How it was tested
- Any platform-specific considerations
- Any security implications

Keep pull requests focused. Avoid combining unrelated refactors, formatting changes, or feature work.

## Commit Guidelines

Use clear, descriptive commit messages.

Examples:

```text
Fix model download checksum verification
Improve network-mode authentication
Add Whisper worker startup validation
Fix frontend model discovery
Update Linux launcher
```

Avoid vague messages such as:

```text
stuff
changes
fix
update
```

## Documentation

If a change affects user-visible behavior, installation, configuration, security, supported hardware, or troubleshooting, update the relevant documentation.

Important documentation includes:

```text
README.md
SECURITY.md
CONTRIBUTING.md
docs/
```

Keep documentation accurate to the current implementation. Do not document features that have not actually been implemented.

## Before Submitting

Run the relevant checks:

```bash
cd app/frontend
npm ci
npm test
npm run build
```

Then review the repository for accidental additions such as:

- model files
- generated output
- credentials
- tokens
- local configuration
- temporary files
- build directories
- downloaded runtimes

For security-sensitive changes, verify the security regression tests separately.

## Security Issues

Please do **not** report security vulnerabilities through a public GitHub issue.

Follow the process described in [`SECURITY.md`](SECURITY.md).

Thank you for helping improve LocalAI Hub.