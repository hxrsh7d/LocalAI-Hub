# Dot-sourced by the setup scripts. Verifies a downloaded GitHub release asset against scripts\config\checksums.txt.
#   Assert-DownloadChecksum -Url <url> -Path <file>
# Returns $true when the checksum matches (or none is pinned for that exact release/asset, which only warns).
# On a mismatch the file is deleted and $false is returned.
$script:ChecksumFile = Join-Path $PSScriptRoot "..\config\checksums.txt"

function Assert-DownloadChecksum {
    param([string]$Url, [string]$Path)
    $checksumFile = $script:ChecksumFile
    if ($Url -notmatch '/releases/download/([^/]+)/([^/?]+)$') {
        Write-Host "   !!  No checksum available for $(Split-Path $Path -Leaf) (not a pinned release asset); skipping verification." -ForegroundColor Yellow
        return $true
    }
    $tag = $Matches[1]; $asset = $Matches[2]
    $expected = $null
    if (Test-Path $checksumFile) {
        foreach ($line in Get-Content $checksumFile) {
            if ($line.StartsWith("#") -or [string]::IsNullOrWhiteSpace($line)) { continue }
            $parts = $line -split '\s+'
            if ($parts.Count -ge 3 -and $parts[1] -eq $tag -and $parts[2] -eq $asset) { $expected = $parts[0]; break }
        }
    }
    if (-not $expected) {
        Write-Host "   !!  No pinned checksum for $asset ($tag); skipping verification. Add it to scripts\config\checksums.txt." -ForegroundColor Yellow
        return $true
    }
    $actual = (Get-FileHash -Algorithm SHA256 -Path $Path).Hash.ToLower()
    if ($actual -ne $expected.ToLower()) {
        Write-Host "   XX  Checksum mismatch for $asset ($tag)." -ForegroundColor Red
        Write-Host "       expected $expected" -ForegroundColor Red
        Write-Host "       actual   $actual" -ForegroundColor Red
        Remove-Item $Path -Force -ErrorAction SilentlyContinue
        return $false
    }
    Write-Host "   OK  Verified SHA-256 of $asset" -ForegroundColor Green
    return $true
}
