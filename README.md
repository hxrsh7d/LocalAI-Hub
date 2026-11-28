<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/logo/localai-hub-logo.svg" />
    <img src="assets/branding/logo/localai-hub-logo.svg" alt="LocalAI Hub logo" width="320" />
  </picture>
</p>

<h1 align="center">LocalAI Hub</h1>

<p align="center">
  <strong>A local-first AI workspace for Image Generation, LLM Chat, Speech-to-Text, and Text-to-Speech — running privately on your own hardware.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Runs-Locally-green?style=for-the-badge" alt="Runs locally" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20macOS-blue?style=for-the-badge" alt="Platforms" />
  <img src="https://img.shields.io/badge/License-MIT-orange?style=for-the-badge" alt="License" />
</p>

## 📖 What is LocalAI Hub?

**LocalAI Hub** is a local-first AI application for Windows, Linux, and macOS.

It brings several local AI capabilities together in one interface:

1. **🎨 Image Generation** — Generate images locally using Stable Diffusion.
2. **💬 Text Chat** — Run local LLMs using `llama.cpp` and GGUF models.
3. **🎙️ Speech-to-Text** — Transcribe audio using Whisper.
4. **🗣️ Text-to-Speech** — Generate natural speech locally using Kokoro TTS.

Your AI processing can run entirely on your own computer without requiring a cloud AI subscription or account.

Internet access is mainly required for initial setup, downloading models, and optional online features.

---

## 🌟 Key Features

- **🔒 Local & Private** — Run AI models locally on your own hardware.
- **📦 Portable** — Runtime components and AI backends are managed inside the project.
- **⚡ Hardware Acceleration** — Supports CUDA, ROCm, Vulkan, Metal, and OpenVINO where available.
- **🧩 Model Manager** — Add and manage supported local AI models.
- **📊 Performance Monitor** — Monitor CPU, RAM, GPU, and VRAM usage.
- **🖼️ Local Output Gallery** — Manage generated images and outputs.
- **💻 Cross-Platform** — Windows, Linux, and macOS support.
- **🌐 Local Web Interface** — Access the application through your browser at `localhost`.

---

## ⚙️ Workspace & Engine Architecture

LocalAI Hub uses separate local AI backends for different tasks.

- **Image Generation** — Uses `stable-diffusion.cpp`.
- **Text Chat** — Uses `llama.cpp`.
- **Speech-to-Text** — Uses `whisper.cpp`.
- **Text-to-Speech** — Uses `kokoro-js`.

Text and image engines are mutually exclusive by default to reduce unnecessary RAM and VRAM usage.

### Model Locations

```text
app/
├── models/          # Image generation models
├── llm-models/      # GGUF language models
├── speech-models/   # Whisper models
└── tts-models/      # Kokoro models/assets
```

---

## 📦 Supported Models

### Image Generation

| Model Type | Support | Location |
|---|---|---|
| Stable Diffusion 1.5 | ✅ Yes | `app/models/` |
| SDXL | ✅ Yes | `app/models/` |
| Single-file SD/SDXL GGUF | ⚠️ Limited | `app/models/` |
| OpenVINO image models | ✅ Intel NPU | `app/openvino-models/` |
| CoreML image models | ✅ Apple Silicon | `app/models/` |
| Flux / HiDream / Hunyuan / Wan / Qwen Image / Z-Image workflows | ❌ No | — |
| LoRA / ControlNet / VAE-only files | ❌ No standalone loading | — |

### Known-Good Image Models

| Model | Type | Approx. Size |
|---|---|---:|
| Juggernaut XL v9 Lightning | SDXL | 7.1 GB |
| DreamShaper XL Lightning | SDXL | 6.9 GB |
| DreamShaper 8 | SD 1.5 | 2.1 GB |
| CyberRealistic V8 | SD 1.5 | 2.0 GB |
| Rev Animated | SD 1.5 | 2.0 GB |
| LCM DreamShaper OpenVINO | OpenVINO | 2.7 GB |

### Text, Speech & TTS

| Workspace | Model Format | Location |
|---|---|---|
| Text Chat | `.gguf` | `app/llm-models/` |
| Speech-to-Text | Whisper `.bin` | `app/speech-models/` |
| Text-to-Speech | Kokoro assets | `app/tts-models/` |

> **Linux:** Prebuilt Linux backends require modern system libraries, including `glibc 2.38+` and `GLIBCXX_3.4.32+`.

---

## 🖥️ Hardware Acceleration

### Windows

| Hardware | Acceleration |
|---|---|
| NVIDIA | CUDA |
| AMD Radeon | Vulkan |
| Intel Arc | Vulkan |
| CPU / unsupported GPU | CPU fallback |

### Linux

| Hardware | Acceleration |
|---|---|
| NVIDIA | CUDA / Vulkan |
| AMD Radeon | ROCm / Vulkan |
| Intel Arc | Vulkan |
| Intel Core Ultra NPU | OpenVINO |
| CPU | CPU fallback |

### macOS

| Hardware | Acceleration |
|---|---|
| Apple Silicon M1+ | Metal |
| CPU | CPU fallback |

Performance depends on the model, model size, quantization, RAM, VRAM, CPU, GPU, and NPU.

---

# 🚀 Installation

LocalAI Hub is portable. There is no traditional system-wide installation.

## Windows

### 1. Download LocalAI Hub

Download or clone the project and open the `LocalAI-Hub` folder.

### 2. Start LocalAI Hub

Double-click:

```text
windows.bat
```

Or run it from PowerShell:

```powershell
.\windows.bat
```

The launcher will prepare the required runtime and backend files.

### 3. Open LocalAI Hub

After startup, open:

```text
http://localhost:12198
```

### 4. Add Models

Place compatible models in the appropriate model directory or use the Model Manager.

For example:

```text
app/models/
```

for image models and:

```text
app/llm-models/
```

for GGUF LLMs.

---

## Linux

### 1. Open the LocalAI Hub folder

```bash
cd LocalAI-Hub
```

### 2. Make the launcher executable

```bash
chmod +x linux.sh
```

### 3. Start LocalAI Hub

```bash
./linux.sh
```

### 4. Open LocalAI Hub

Open:

```text
http://localhost:12198
```

The launcher handles the required runtime and backend setup.

---

## macOS

### 1. Open the LocalAI Hub folder

```bash
cd LocalAI-Hub
```

### 2. Make the launcher executable

```bash
chmod +x mac.sh
```

### 3. Start LocalAI Hub

```bash
./mac.sh
```

### 4. Open LocalAI Hub

Open:

```text
http://localhost:12198
```

Apple Silicon Macs are supported through the Metal backend.

---

## 📁 Project Structure

```text
LocalAI-Hub/
├── windows.bat
├── linux.sh
├── mac.sh
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
│
├── assets/
│   └── branding/
│
├── docs/
│
├── scripts/
│   ├── setup/
│   ├── reset/
│   ├── server/
│   ├── workers/
│   ├── build/
│   └── config/
│
└── app/
    ├── frontend/
    ├── models/
    ├── llm-models/
    ├── speech-models/
    └── tts-models/
```

---

## 🛠️ Troubleshooting

### LocalAI Hub does not start

Run the launcher again from the project directory.

Windows:

```powershell
.\windows.bat
```

Linux:

```bash
./linux.sh
```

macOS:

```bash
./mac.sh
```

### Port 12198 is already in use

LocalAI Hub normally uses:

```text
12198
```

Check the launcher output for the address selected when another process is already using the default port.

### Models are not detected

Check that the model:

- Uses a supported format.
- Is placed in the correct directory.
- Is compatible with the selected workspace.

### Linux reports a GLIBC error

The prebuilt Linux backends require:

```text
glibc 2.38+
GLIBCXX_3.4.32+
```

Use a newer Linux distribution or build the backend from source.

### Windows reports `0xC0000135`

Run the setup process again:

```text
scripts/setup/setup.ps1
```

This can restore missing runtime and backend dependencies.

---

## 🔐 Privacy & Security

LocalAI Hub is designed for local-first operation.

By default, the server listens only on the local machine:

```text
127.0.0.1
```

Network access is not enabled by default.

If you intentionally enable network mode, authentication and additional security controls are used for protected API and inference endpoints.

Do not expose LocalAI Hub directly to the public internet.

---

## 🧑‍💻 Build from Source

Frontend source:

```text
app/frontend/
```

Install dependencies:

```bash
cd app/frontend
npm ci
```

Build:

```bash
npm run build
```

---

## 🤝 Contributing

Contributions, bug reports, improvements, and suggestions are welcome.

See:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [SECURITY.md](SECURITY.md)

for more information.

---

## 📄 License

LocalAI Hub is released under the **MIT License**.

See [LICENSE](LICENSE) for the complete license text.

---

**LocalAI Hub 1.0.0**  
**Run AI locally. Keep your data local.**