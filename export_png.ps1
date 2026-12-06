# Export all slides of every .pptx in the Cos209 folder to PNG using PowerPoint COM.
param(
  [string]$SourceDir = "C:\Users\FORTUNE W.MARVELLOUS\Documents\Personal\Past questions\Cos209",
  [string]$OutRoot   = "C:\Users\FORTUNE W.MARVELLOUS\Documents\Personal\Past questions\Cos209\_slides"
)
$ErrorActionPreference = "Stop"
if (-not (Test-Path $OutRoot)) { New-Item -ItemType Directory -Force -Path $OutRoot | Out-Null }

$ppt = New-Object -ComObject PowerPoint.Application
try {
  $files = Get-ChildItem -Path $SourceDir -Filter *.pptx -File
  foreach ($f in $files) {
    $safe = ($f.BaseName -replace '[^A-Za-z0-9._-]', '_')
    if ($safe.Length -gt 60) { $safe = $safe.Substring(0,60) }
    $dest = Join-Path $OutRoot $safe
    if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Force -Path $dest | Out-Null }
    Write-Output "OPEN: $($f.Name)"
    $pres = $ppt.Presentations.Open($f.FullName, $true, $false, $false)
    $pres.SaveCopyAs($dest, 18)   # 18 = ppSaveAsPNG (exports every slide)
    $pres.Close()
  }
} finally {
  $ppt.Quit()
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null
}
Write-Output "DONE"
Get-ChildItem -Path $OutRoot -Recurse -Filter *.PNG | Measure-Object | Select-Object -ExpandProperty Count
Get-ChildItem -Path $OutRoot -Recurse -Filter *.png | Measure-Object | Select-Object -ExpandProperty Count
