# Third-Party Notices

LocalAI Hub itself is MIT licensed. It downloads, runs or depends on the following third-party components, which keep their own licenses.
Licenses are listed as published by each project at the time of writing; **check the linked repositories for the authoritative text** and
include their license files if you redistribute their binaries.

## Downloaded at setup time (not shipped in this repository)
| Component | Use | License |
| :--- | :--- | :--- |
| [stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp) | Image generation backend | MIT |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Text chat backend | MIT |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Speech-to-text backend | MIT |
| [leaxer-stable-diffusion](https://github.com/leaxer-ai/leaxer-stable-diffusion) | Optional prebuilt Linux CUDA backend | See repository |
| [Node.js](https://nodejs.org) | Portable runtime | MIT (plus bundled third-party licenses) |
| [kokoro-js](https://github.com/hexgrad/kokoro) / [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Text-to-speech | Apache-2.0 |
| [ONNX Runtime](https://github.com/microsoft/onnxruntime), `@huggingface/transformers` | TTS inference | MIT / Apache-2.0 |
| [OpenVINO](https://github.com/openvinotoolkit/openvino) & GenAI, Hugging Face `diffusers`, `huggingface-hub` | Optional Intel NPU path | Apache-2.0 |
| [coremltools](https://github.com/apple/coremltools), [ml-stable-diffusion](https://github.com/apple/ml-stable-diffusion), PyTorch | Optional Apple NPU path | BSD-3-Clause / MIT / BSD-style |
| Microsoft Visual C++ Redistributable | Windows runtime prerequisite | Microsoft license terms (installed from aka.ms) |

## Frontend dependencies (see `app/frontend/package.json`)
React, React DOM, Vite, `@vitejs/plugin-react`, KaTeX (MIT); `lucide-react` (ISC); `pdfjs-dist` (Apache-2.0);
`@fontsource-variable/inter` (package MIT, Inter font under SIL OFL 1.1); `@tauri-apps/*` (MIT / Apache-2.0).
Run `npx license-checker --production` in `app/frontend` for the full transitive list.

## Models
Model weights (Stable Diffusion checkpoints, GGUF language models, Whisper models, Kokoro voices) are **not** part of this project and are
licensed by their creators (some are non-commercial or carry use restrictions such as OpenRAIL). You are responsible for complying with them.
