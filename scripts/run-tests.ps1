# Run the test suite on a hidden console of its own and return immediately. `run_tests.py`
# does the running, several files at a time.
#
# The suite takes minutes, and when a tool call's console is torn down Windows sends
# Ctrl-C to everything attached to it. The redirection has to happen inside the child:
# `Start-Process -RedirectStandardOutput` makes it inherit the caller's console.
#
#   powershell -NoProfile -File scripts\run-tests.ps1
#
# Wait for <out>\pytest.done, which holds the exit code, then read <out>\pytest.out. Both
# paths are printed on start and are this checkout's own. The last lines of pytest.out name
# whatever failed. A whole suite waits for any other on this computer, and pytest.out says so.

param(
    # Defaults to a directory of this checkout's own under %TEMP%.
    [string] $OutDir,
    # A subset is `-Target tests/test_grid.py`; several are separated by spaces.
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

# A run holds its transcript open until it ends, and a second one here would spoil both files.
if ((Test-Path $out) -and -not (Test-Path $done)) {
    try {
        [System.IO.File]::Open($out, 'Open', 'ReadWrite', 'None').Close()
    } catch [System.IO.IOException] {
        Write-Output "NOT started: the run started earlier in this checkout is still going."
        Write-Output "  wait for   $done"
        Write-Output "  or give this one a folder of its own with -OutDir"
        exit 1
    }
}
Remove-Item $out, $done -ErrorAction SilentlyContinue

# Out-File rather than `*>`, which writes UTF-16 in PowerShell 5.1 and leaves the
# transcript full of NULs for whatever reads it back. $LASTEXITCODE survives the
# pipeline; $? does not, and is not what is recorded here.
$inner = "python scripts\run_tests.py $Target 2>&1 | Out-File -Encoding utf8 '$out'; " +
         "Set-Content -Encoding utf8 '$done' `$LASTEXITCODE"
Start-Process -FilePath 'powershell.exe' `
    -ArgumentList '-NoProfile', '-NonInteractive', '-Command', $inner `
    -WorkingDirectory $repo -WindowStyle Hidden

# Until the transcript exists, the check above cannot see this run.
for ($i = 0; $i -lt 100 -and -not (Test-Path $out); $i++) { Start-Sleep -Milliseconds 100 }

Write-Output "started: $Target"
Write-Output "  transcript $out"
Write-Output "  exit code  $done  (appears when the run finishes)"
