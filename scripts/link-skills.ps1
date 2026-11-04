#Requires -Version 5.1
<#
.SYNOPSIS
    Synchronize repository skills to one or more Agent skill directories.

.DESCRIPTION
    Uses Windows directory junctions. Read targets from root skill-targets.json only.
    Creates skill-targets.json from the root example on first run.
    Pruning is opt-in and only removes junctions that point inside this repository.

.EXAMPLE
    .\link-skills.ps1
.EXAMPLE
    .\link-skills.ps1 -WhatIf
.EXAMPLE
    .\link-skills.ps1 -Prune -WhatIf
#>
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'Medium')]
param(
    [string]$RepoRoot,
    [switch]$Prune,
    [switch]$Json
)

$ErrorActionPreference = 'Stop'

if (-not $RepoRoot) {
    if ($PSScriptRoot) {
        $RepoRoot = Split-Path -Parent $PSScriptRoot
    }
    elseif ($MyInvocation.MyCommand.Path) {
        $RepoRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
    }
    else {
        $RepoRoot = $PWD.Path
    }
}
$RepoRoot = [IO.Path]::GetFullPath($RepoRoot).TrimEnd('\', '/')
$sortSkills = Join-Path $RepoRoot 'sort-skills'
$configPath = Join-Path $RepoRoot 'skill-targets.json'
function Write-Status {
    param([string]$Message, [ConsoleColor]$Color = [ConsoleColor]::Gray)
    if (-not $Json) {
        Write-Host $Message -ForegroundColor $Color
    }
}

function Resolve-FullPath {
    param([string]$Path, [string]$BasePath)
    $expanded = [Environment]::ExpandEnvironmentVariables($Path)
    if (-not [IO.Path]::IsPathRooted($expanded)) {
        $expanded = Join-Path $BasePath $expanded
    }
    return [IO.Path]::GetFullPath($expanded).TrimEnd('\', '/')
}

function Test-PathInside {
    param([string]$Child, [string]$Parent)
    $childFull = [IO.Path]::GetFullPath($Child).TrimEnd('\', '/')
    $parentFull = [IO.Path]::GetFullPath($Parent).TrimEnd('\', '/') + [IO.Path]::DirectorySeparatorChar
    return $childFull.StartsWith($parentFull, [StringComparison]::OrdinalIgnoreCase)
}

function Get-LinkTarget {
    param([IO.FileSystemInfo]$Item)
    if (-not ($Item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        return $null
    }
    $target = @($Item.Target)[0]
    if (-not $target) {
        return $null
    }
    if (-not [IO.Path]::IsPathRooted($target)) {
        $target = Join-Path $Item.Parent.FullName $target
    }
    return [IO.Path]::GetFullPath($target).TrimEnd('\', '/')
}

if (-not (Test-Path -LiteralPath $sortSkills -PathType Container)) {
    throw "sort-skills not found at $sortSkills"
}

if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    $examplePath = Join-Path $RepoRoot 'skill-targets.example.json'
    if (-not (Test-Path -LiteralPath $examplePath -PathType Leaf)) {
        throw "Configuration example not found: $examplePath"
    }
    if ($PSCmdlet.ShouldProcess($configPath, 'Create local target configuration from example')) {
        Copy-Item -LiteralPath $examplePath -Destination $configPath
    }
    # WhatIf reads the example without creating the local configuration.
    $configReadPath = $examplePath
}
else {
    $configReadPath = $configPath
}
try {
    $config = Get-Content -Raw -Encoding UTF8 -LiteralPath $configReadPath | ConvertFrom-Json
}
catch {
    throw "Invalid JSON in $configReadPath : $($_.Exception.Message)"
}
if ($config.targets -isnot [array] -or $config.targets.Count -eq 0) {
    throw 'skill-targets.json must contain a non-empty targets array.'
}
foreach ($entry in $config.targets) {
    if ($entry -isnot [string] -or [string]::IsNullOrWhiteSpace($entry)) {
        throw 'Each targets entry must be a non-empty directory path.'
    }
}
$targets = @($config.targets | ForEach-Object { Resolve-FullPath -Path $_ -BasePath $RepoRoot } | Sort-Object -Unique)
foreach ($target in $targets) {
    if ($target -eq $RepoRoot -or (Test-PathInside -Child $target -Parent $RepoRoot)) {
        throw "Target must be outside the repository: $target"
    }
    if ((Test-Path -LiteralPath $target) -and -not (Test-Path -LiteralPath $target -PathType Container)) {
        throw "Target is not a directory: $target"
    }
}

$skillFiles = @(Get-ChildItem -Path $sortSkills -Recurse -Filter 'SKILL.md' -File -Force)
$maintenanceSkill = Join-Path $RepoRoot '.agents\skills\maintain-aurora-skills\SKILL.md'
if (Test-Path -LiteralPath $maintenanceSkill -PathType Leaf) {
    $skillFiles += Get-Item -LiteralPath $maintenanceSkill -Force
}
if ($skillFiles.Count -eq 0) {
    throw 'No SKILL.md files were found.'
}

$skills = @{}
foreach ($file in $skillFiles) {
    $name = $file.Directory.Name
    $source = [IO.Path]::GetFullPath($file.Directory.FullName).TrimEnd('\', '/')
    if ($skills.ContainsKey($name)) {
        throw "Duplicate skill name '$name': '$source' and '$($skills[$name])'"
    }
    $skills[$name] = $source
}

$results = [Collections.Generic.List[object]]::new()
$expectedSources = @{}
foreach ($source in $skills.Values) {
    $expectedSources[$source.ToLowerInvariant()] = $true
}

foreach ($target in $targets) {
    if (-not (Test-Path -LiteralPath $target)) {
        if ($PSCmdlet.ShouldProcess($target, 'Create target skill directory')) {
            New-Item -ItemType Directory -Path $target -Force | Out-Null
        }
    }
    if (-not (Test-Path -LiteralPath $target)) {
        continue
    }

    Write-Status "==> Synchronizing $($skills.Count) skills to $target (Junction)" Cyan

    foreach ($name in ($skills.Keys | Sort-Object)) {
        $source = $skills[$name]
        $destination = Join-Path $target $name
        $existing = Get-Item -LiteralPath $destination -Force -ErrorAction SilentlyContinue

        if ($existing) {
            $linkTarget = Get-LinkTarget -Item $existing
            if ($linkTarget -and $linkTarget.Equals($source, [StringComparison]::OrdinalIgnoreCase)) {
                $results.Add([pscustomobject]@{ Target=$target; Skill=$name; Status='unchanged'; Path=$destination })
                Write-Status "  = $name" DarkGray
                continue
            }
            $ownedLink = $linkTarget -and (Test-PathInside -Child $linkTarget -Parent $RepoRoot)
            if (-not $ownedLink) {
                $results.Add([pscustomobject]@{ Target=$target; Skill=$name; Status='conflict'; Path=$destination })
                Write-Status "  ! $name (existing path is not managed by this repository)" Yellow
                continue
            }
            if ($PSCmdlet.ShouldProcess($destination, 'Replace repository skill junction')) {
                [IO.Directory]::Delete($destination, $false)
            }
        }
        if (-not (Test-Path -LiteralPath $destination) -and $PSCmdlet.ShouldProcess($destination, "Create junction to $source")) {
            New-Item -ItemType Junction -Path $destination -Target $source | Out-Null
            $results.Add([pscustomobject]@{ Target=$target; Skill=$name; Status='linked'; Path=$destination })
            Write-Status "  + $name" Green
        }
    }

    if ($Prune) {
        foreach ($item in Get-ChildItem -LiteralPath $target -Force) {
            $linkTarget = Get-LinkTarget -Item $item
            if (-not $linkTarget -or -not (Test-PathInside -Child $linkTarget -Parent $RepoRoot)) {
                continue
            }
            if ($expectedSources.ContainsKey($linkTarget.ToLowerInvariant())) {
                continue
            }
            if ($PSCmdlet.ShouldProcess($item.FullName, "Remove stale repository junction to $linkTarget")) {
                [IO.Directory]::Delete($item.FullName, $false)
                $results.Add([pscustomobject]@{ Target=$target; Skill=$item.Name; Status='pruned'; Path=$item.FullName })
                Write-Status "  - $($item.Name)" Red
            }
        }
    }
}

if ($Json) {
    ConvertTo-Json -InputObject @($results) -Depth 4
}
else {
    $summary = $results | Group-Object Status | Sort-Object Name | ForEach-Object { "$($_.Name)=$($_.Count)" }
    Write-Host ""
    Write-Host ("Done: " + ($summary -join ', ')) -ForegroundColor Cyan
}
