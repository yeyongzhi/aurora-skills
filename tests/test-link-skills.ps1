#Requires -Version 5.1
$ErrorActionPreference = 'Stop'
$syncScript = Join-Path (Split-Path -Parent $PSScriptRoot) 'scripts\link-skills.ps1'
$testBase = Join-Path ([IO.Path]::GetTempPath()) ('aurora-sync-test-' + [guid]::NewGuid().ToString('N'))
$repo = Join-Path $testBase 'repo'
$targetA = Join-Path $testBase 'agent-a'
$targetB = Join-Path $testBase 'agent-b'
$legacyTarget = Join-Path $testBase 'legacy-agent'
function Assert-True($Condition, [string]$Message) {
    if (-not $Condition) { throw "FAIL: $Message" }
}
function Write-Config($Path, $Targets) {
    @{ targets = @($Targets) } | ConvertTo-Json | Set-Content -LiteralPath $Path -Encoding UTF8
}
try {
    New-Item -ItemType Directory -Path "$repo\sort-skills\development\alpha", "$repo\sort-skills\development\beta", "$repo\scripts" -Force | Out-Null
    Set-Content -LiteralPath "$repo\sort-skills\development\alpha\SKILL.md" -Value '# Alpha'
    Set-Content -LiteralPath "$repo\sort-skills\development\beta\SKILL.md" -Value '# Beta'
    Write-Config "$repo\skill-targets.example.json" @($targetA, $targetB, $targetA)
    Write-Config "$repo\scripts\skill-targets.json" @($legacyTarget)

    & $syncScript -RepoRoot $repo -WhatIf | Out-Null
    Assert-True (-not (Test-Path "$repo\skill-targets.json")) 'WhatIf must not create config'
    Assert-True (-not (Test-Path $targetA)) 'WhatIf must not create target'

    & $syncScript -RepoRoot $repo | Out-Null
    Assert-True (Test-Path "$repo\skill-targets.json") 'first run creates config'
    Assert-True (-not (Test-Path $legacyTarget)) 'legacy config is ignored'
    foreach ($target in @($targetA, $targetB)) {
        $link = Get-Item -LiteralPath "$target\alpha"
        Assert-True ($link.LinkType -eq 'Junction') 'both targets receive junctions'
        Assert-True ((Get-Content "$target\alpha\SKILL.md") -eq '# Alpha') 'linked content is accessible'
    }
    $results = & $syncScript -RepoRoot $repo -Json | ConvertFrom-Json
    Assert-True (@($results).Count -eq 4) 'duplicate targets are deduplicated'
    Assert-True (@($results | Where-Object Status -ne 'unchanged').Count -eq 0) 'repeated sync is idempotent'
    Set-Content -LiteralPath "$repo\sort-skills\development\alpha\SKILL.md" -Value '# Changed'
    Assert-True ((Get-Content "$targetB\alpha\SKILL.md") -eq '# Changed') 'source changes are immediately visible'

    [IO.Directory]::Delete("$targetA\alpha", $false)
    New-Item -ItemType Directory -Path "$targetA\alpha" | Out-Null
    Set-Content -LiteralPath "$targetA\alpha\keep.txt" -Value 'user data'
    $results = & $syncScript -RepoRoot $repo -Json | ConvertFrom-Json
    Assert-True (@($results | Where-Object Status -eq 'conflict').Count -eq 1) 'real directories report conflicts'
    Assert-True ((Get-Content "$targetA\alpha\keep.txt") -eq 'user data') 'conflicting user content is preserved'

    # This move stays within the verified temporary fixture.
    $oldSkill = [IO.Path]::GetFullPath("$repo\sort-skills\development\beta")
    $newSkill = [IO.Path]::GetFullPath("$repo\sort-skills\development\gamma")
    Assert-True ($oldSkill.StartsWith($testBase + '\') -and $newSkill.StartsWith($testBase + '\')) 'move paths stay in fixture'
    Move-Item -LiteralPath $oldSkill -Destination $newSkill
    & $syncScript -RepoRoot $repo -Prune -WhatIf | Out-Null
    Assert-True ($null -ne (Get-Item -LiteralPath "$targetA\beta" -Force)) 'WhatIf preserves stale junctions'
    & $syncScript -RepoRoot $repo -Prune | Out-Null
    Assert-True ($null -eq (Get-Item -LiteralPath "$targetA\beta" -Force -ErrorAction SilentlyContinue)) 'prune removes stale junctions'
    Assert-True (Test-Path "$targetB\gamma\SKILL.md") 'moved skill is linked'
    Assert-True (Test-Path "$targetA\alpha\keep.txt") 'prune preserves ordinary directories'

    Write-Config "$repo\skill-targets.json" @()
    $rejected = $false
    try { & $syncScript -RepoRoot $repo | Out-Null } catch { $rejected = $true }
    Assert-True $rejected 'empty config fails instead of using a fallback'
    Set-Content -LiteralPath "$repo\skill-targets.json" -Value '{broken'
    $rejected = $false
    try { & $syncScript -RepoRoot $repo | Out-Null } catch { $rejected = $true }
    Assert-True $rejected 'malformed config fails'
    Write-Config "$repo\skill-targets.json" @("$repo\nested-target")
    $rejected = $false
    try { & $syncScript -RepoRoot $repo | Out-Null } catch { $rejected = $true }
    Assert-True $rejected 'targets inside the source repository are rejected'
    Write-Host 'PASS: initialization, preview, multiple targets, deduplication, idempotence, conflicts, moves, prune, invalid config.'
}
finally {
    $resolvedBase = [IO.Path]::GetFullPath($testBase)
    $tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd('\') + '\'
    if (-not $resolvedBase.StartsWith($tempRoot, [StringComparison]::OrdinalIgnoreCase) -or (Split-Path -Leaf $resolvedBase) -notlike 'aurora-sync-test-*') {
        throw 'Refusing to clean an unexpected fixture path.'
    }
    # Remove only junction entries, never traverse their source directories.
    foreach ($target in @($targetA, $targetB)) {
        if (Test-Path -LiteralPath $target) {
            foreach ($entry in Get-ChildItem -LiteralPath $target -Force) {
                if ($entry.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                    [IO.Directory]::Delete($entry.FullName, $false)
                }
            }
        }
    }
    if (Test-Path -LiteralPath $resolvedBase) { Remove-Item -LiteralPath $resolvedBase -Recurse -Force }
}
