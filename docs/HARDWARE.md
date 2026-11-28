# Hardware and Backend Support

| Platform | Acceleration | Status |
|---|---|---|
| Windows | NVIDIA CUDA | Supported when matching backend is available |
| Windows | Vulkan | Supported |
| Windows | CPU | Supported fallback |
| Linux | Vulkan | Supported on compatible systems |
| Linux | CUDA | Supported when runtime/backend is available |
| Linux | ROCm | Supported when runtime/backend is available |
| Linux | SYCL | Supported for compatible Intel hardware |
| Linux | CPU | Supported fallback |
| macOS Apple Silicon | Metal/Core ML paths | Supported where required runtime/model is installed |
| macOS Intel | CPU/compatible paths | Hardware-dependent |

Backend compatibility is checked at runtime; the table is not a guarantee for every GPU/model combination.
