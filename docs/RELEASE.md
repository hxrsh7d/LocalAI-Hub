# LocalAI Hub 1.0.0 — Release Readiness

This document records the release baseline for the LocalAI Hub 1.0.0 source repository.

## Repository contents

The public repository contains the application source, platform launchers, setup scripts, security controls, tests, documentation, licensing notices, and GitHub workflow configuration required to reproduce the project. Generated runtimes, downloaded models, caches, runtime secrets, and local output data are excluded through `.gitignore`.

## Distribution model

The source repository is usable without a prebuilt Windows `.exe`. On Windows, `windows.bat` is the supported launcher and prepares the portable runtime/backend components under the project directory as needed.

A future desktop distribution may provide a native launcher, but that is not a prerequisite for the 1.0.0 source release.

## Versioning

- LocalAI Hub: **1.0.0**
- Frontend package: **1.0.0**
- Frontend lockfile: **1.0.0**
- Third-party backend/runtime versions remain independently versioned.

## Release validation

Run the following from a clean checkout before publishing:

```bash
cd app/frontend
npm ci
npm test
npm run build
```

Then run the repository syntax/security checks described by `.github/workflows/ci.yml`. On Windows, launch `windows.bat` and verify the WebUI at `http://localhost:12198`.

## GitHub publication

1. Commit the source tree without generated runtimes, models, secrets, or local configuration.
2. Push the repository to GitHub.
3. Confirm CI is green.
4. Create the `v1.0.0` tag/release.
5. Attach the tested Windows portable ZIP when the release archive is prepared.
6. Keep the repository source and release archive version-aligned.
