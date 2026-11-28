# Stops leftover backend processes from a previous run of THIS app.
# Only processes that are LISTENING on one of the given ports AND whose executable lives inside the
# app folder are stopped. Anything else using those ports is left alone.
param(
    [Parameter(Mandatory = $true)][int[]]$Ports,
    [Parameter(Mandatory = $true)][string]$AppDir
)
$ErrorActionPreference = "SilentlyContinue"
$appRoot = [System.IO.Path]::GetFullPath($AppDir).TrimEnd('\') + '\'
foreach ($port in $Ports) {
    Get-NetTCPConnection -LocalPort $port -State Listen | ForEach-Object {
        $proc = Get-Process -Id $_.OwningProcess
        if ($proc -and $proc.Path -and $proc.Path.StartsWith($appRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
            Stop-Process -Id $proc.Id -Force
        }
    }
}
