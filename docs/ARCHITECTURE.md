# LocalAI Hub Architecture

LocalAI Hub is primarily a portable local web application: a Node.js server under `scripts/server/serve.cjs` serves the built React frontend and manages the local AI runtimes. Platform launchers (`windows.bat`, `linux.sh`, `mac.sh`) perform setup and start the server.

The frontend also contains optional Tauri API integration hooks for environments that provide Tauri runtime APIs. The current repository does not contain a complete `src-tauri` Rust application or Tauri native build configuration, so the supported portable distribution path is the local server/launcher workflow. Tauri-specific fallback code should be treated as compatibility scaffolding until a native desktop target is formally added.

## Runtime flow

```text
Launcher
  -> platform setup
  -> portable Node.js
  -> scripts/server/serve.cjs
  -> React/Vite build in app/dist
  -> local AI backends
      - stable-diffusion.cpp
      - llama.cpp
      - whisper.cpp
      - Kokoro
      - optional OpenVINO/Core ML paths
```

The server keeps AI backends on loopback interfaces and dynamically selects fallback ports when preferred backend ports are occupied. The public UI defaults to `127.0.0.1:12198`.
