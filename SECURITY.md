# Security Policy

## Supported Versions

Only the latest release on the default branch receives security fixes.

| Version | Supported |
|---|---|
| Latest release | ✅ Yes |
| Older releases | ❌ No |

## Reporting a Vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.**

Use GitHub's private vulnerability reporting:

**Repository → Security → Report a vulnerability**

When reporting a vulnerability, please include:

- Affected LocalAI Hub version or commit
- Operating system and version
- Affected component or file, if known
- Steps to reproduce the issue
- Expected and actual behavior
- Potential security impact
- Any proof-of-concept or relevant logs, if available

You can expect an acknowledgement within a few days.

Please allow reasonable time for investigation and remediation before publicly disclosing the vulnerability.

## Security Model

LocalAI Hub is designed as a **single-user, local-first application**.

By default, LocalAI Hub listens only on the local machine and does not require authentication for loopback access. Network access is an intentional configuration change and requires authentication for protected APIs.

### Default Local Mode

The server binds to:

```text
127.0.0.1
```

By default:

- The WebUI is available only from the local computer.
- Protected network authentication is not required for normal loopback use.
- Requests from unexpected web origins are rejected.
- Browser requests containing an incompatible `Host`, `Origin`, or `Sec-Fetch-Site` are restricted.

These protections are intended to reduce the risk of another website interacting with the local LocalAI Hub server through a user's browser.

### Network Mode

Network access can be intentionally enabled with:

```text
LOCALAI_HUB_HOST=0.0.0.0
```

This makes LocalAI Hub accessible from other devices on the network.

Network mode protects sensitive API and inference endpoints with an access token.

Depending on the enabled functionality, network-accessible endpoints may provide capabilities such as:

- File import and management
- Model downloads
- Chat and inference
- Chat history
- Image generation
- Text-to-speech

**Do not expose LocalAI Hub to untrusted networks or directly to the public internet.**

Only enable network mode when you understand and accept the associated security risks.

## Third-Party Model Files

LocalAI Hub loads third-party model files using native AI backends.

Examples include:

```text
.gguf
.safetensors
.ckpt
.bin
```

These files may be parsed by native components such as:

- `llama.cpp`
- `stable-diffusion.cpp`
- `whisper.cpp`

Only download models from sources you trust.

A malicious or specially crafted model file could potentially target vulnerabilities in the underlying parser or native backend.

Model security is therefore also dependent on the security of the upstream backend and the source of the model files.

## Web Search

LocalAI Hub includes an optional web-search feature.

The web-search system:

1. Fetches publicly accessible web content.
2. Blocks private and loopback network addresses.
3. Provides retrieved page text to the local AI model.

Web pages are **untrusted input**.

A webpage may contain malicious instructions or prompt-injection content designed to influence the AI model.

Do not treat instructions contained in retrieved web pages as trusted commands.

Model-generated responses based on web content should be reviewed before taking consequential actions.

## In-Scope Components

Security reports are welcome for vulnerabilities affecting LocalAI Hub components, including:

- Node.js server
- `scripts/server/`
- `scripts/search/`
- Frontend application
- Setup and launcher scripts
- Python workers
- Authentication and network-access controls
- Local file handling
- Model download and import functionality
- Security-sensitive configuration

## Out of Scope

The following are generally outside the scope of LocalAI Hub's security policy:

- Vulnerabilities that exist only in upstream third-party projects
- Vulnerabilities in third-party model files or services
- Issues requiring LocalAI Hub to already be intentionally exposed to a hostile network
- Issues requiring local administrative access or physical access to the user's computer
- General bugs that do not have a meaningful security impact

For vulnerabilities originating in upstream projects such as `llama.cpp`, `stable-diffusion.cpp`, or `whisper.cpp`, please report the issue to the appropriate upstream project when applicable.

## Security Updates

Security fixes may include:

- Patches to LocalAI Hub
- Updated dependencies
- Updated bundled backends
- Configuration changes
- Additional authentication or request protections
- Documentation and security guidance

Users should update to the latest supported release to receive security fixes.

## Responsible Disclosure

Please avoid publicly disclosing a vulnerability before a reasonable opportunity has been provided to investigate and address it.

When a fix is available, the project may publish relevant security information so users can understand the impact and update their installations.

Thank you for helping keep LocalAI Hub and its users safe.