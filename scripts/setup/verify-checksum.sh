#!/usr/bin/env bash
# Sourced by the setup scripts. Verifies a downloaded GitHub release asset against scripts/config/checksums.txt.
#   verify_download <url> <file>
# Returns 0 when the checksum matches (or no checksum is pinned for that exact release/asset, which only warns),
# and returns 1 after deleting the file when the checksum does NOT match.

_VERIFY_CHECKSUM_FILE="$(cd "$(dirname "${BASH_SOURCE[0]}")/../config" && pwd)/checksums.txt"

_sha256_of() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1
  elif command -v shasum >/dev/null 2>&1; then shasum -a 256 "$1" | cut -d' ' -f1
  elif command -v openssl >/dev/null 2>&1; then openssl dgst -sha256 "$1" | awk '{print $NF}'
  else return 1; fi
}

verify_download() {
  local url="$1" file="$2" tag asset expected actual
  if [[ "$url" =~ /releases/download/([^/]+)/([^/?]+)$ ]]; then
    tag="${BASH_REMATCH[1]}"; asset="${BASH_REMATCH[2]}"
  else
    echo "   !!   No checksum available for $(basename "$file") (not a pinned release asset); skipping verification." >&2
    return 0
  fi
  expected="$(awk -v t="$tag" -v a="$asset" '$1 !~ /^#/ && $2 == t && $3 == a { print $1; exit }' "$_VERIFY_CHECKSUM_FILE" 2>/dev/null || true)"
  if [[ -z "$expected" ]]; then
    echo "   !!   No pinned checksum for $asset ($tag); skipping verification. Add it to scripts/config/checksums.txt." >&2
    return 0
  fi
  if ! actual="$(_sha256_of "$file")"; then
    echo "   XX   No sha256 tool found (sha256sum, shasum or openssl); cannot verify $asset." >&2
    rm -f "$file"; return 1
  fi
  if [[ "$actual" != "$expected" ]]; then
    echo "   XX   Checksum mismatch for $asset ($tag)." >&2
    echo "        expected $expected" >&2
    echo "        actual   $actual" >&2
    echo "        The download was deleted. Retry, and report this if it keeps happening." >&2
    rm -f "$file"; return 1
  fi
  echo "   OK   Verified SHA-256 of $asset"
}
