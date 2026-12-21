# Run the test suite on a hidden console of its own and return immediately.
#
# The suite takes minutes, and when a tool call's console is torn down Windows sends
# Ctrl-C to everything attached to it. The redirection has to happen inside the child:
# `Start-Process -RedirectStandardOutput` makes it inherit the caller's console.
#
#   powershell -NoProfile -File scripts\run-tests.ps1
#
# Wait for <out>\pytest.done, which holds the exit code, then read <out>\pytest.out. Both
# paths are printed on start and are this checkout's own.
#
# That console has no valid stdin, so code that spawns a subprocess without naming its
# stdin fails here with WinError 6. Fix the spawn: `stdin=subprocess.DEVNULL`.

param(
    # Defaults to a directory of this checkout's own under %TEMP%.
    [string] $OutDir,
    # Passed through to pytest, so a subset is `-Target tests/test_grid.py`.
    [string] $Target = 'tests'
)

$ErrorActionPreference = 'Stop'

$repo = Split-Path -Parent $PSScriptRoot

if (-not $OutDir) {
    # Per checkout, so two worktrees running at once do not overwrite each other.
    $sha = [System.Security.Cryptography.SHA1]::Create()
    try {
        $bytes = $sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($repo.ToLowerInvariant()))
    } finally {
        $sha.Dispose()
    }
    $tag = -join ($bytes[0..3] | ForEach-Object { $_.ToString('x2') })
    $OutDir = Join-Path $env:TEMP ('photos-tests-' + (Split-Path -Leaf $repo) + '-' + $tag)
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$out = Join-Path $OutDir 'pytest.out'
$done = Join-Path $OutDir 'pytest.done'
Remove-Item $out, $done -ErrorAction SilentlyContinue

# Out-File rather than `*>`, which writes UTF-16 in PowerShell 5.1 and leaves the
# transcript full of NULs for whatever reads it back. $LASTEXITCODE survives the
# pipeline; $? does not, and is not what is recorded here.
$inner = "python -m pytest $Target -q 2>&1 | Out-File -Encoding utf8 '$out'; " +
         "Set-Content -Encoding utf8 '$done' `$LASTEXITCODE"
Start-Process -FilePath 'powershell.exe' `
    -ArgumentList '-NoProfile', '-NonInteractive', '-Command', $inner `
    -WorkingDirectory $repo -WindowStyle Hidden

Write-Output "started: $Target"
Write-Output "  transcript $out"
Write-Output "  exit code  $done  (appears when the run finishes)"
