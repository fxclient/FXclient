# package.ps1
# Builds a self-contained portable Windows package for FXclient connecting to live Territorial.io servers.
$ErrorActionPreference = 'Stop'
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$buildDir = Join-Path $projectRoot 'build'
if (-not (Test-Path (Join-Path $buildDir 'index.html'))) {
  throw 'Missing ./build/index.html. Run "npm run build" before packaging.'
}

$releaseDir = Join-Path $projectRoot 'release'
$packageDir = Join-Path $releaseDir 'FXclient-portable'
$archivePath = Join-Path $releaseDir 'FXclient-portable.zip'

if (Test-Path $packageDir) { Remove-Item -LiteralPath $packageDir -Recurse -Force }
New-Item -ItemType Directory -Path $packageDir -Force | Out-Null

foreach ($name in @('server.cjs', 'start.cmd', 'readme.md', 'LICENSE.txt')) {
  $src = Join-Path $projectRoot $name
  if (Test-Path $src) {
    Copy-Item -LiteralPath $src -Destination (Join-Path $packageDir $name)
  }
}
Copy-Item -LiteralPath $buildDir -Destination (Join-Path $packageDir 'build') -Recurse

# Official Node.js v24.21.0 win-x64 node.exe SHA256
$runtimeHash = 'BA4E6D110E8C1592A1ECD390F6B05F3DA124B13871A5BE62B341A07A853C6C32'
$runtimePath = Join-Path $packageDir 'node.exe'
$cachedNode = Join-Path $projectRoot '.tmp\node-v24.21.0-win-x64\node.exe'

if ((Test-Path $cachedNode) -and ((Get-FileHash -LiteralPath $cachedNode -Algorithm SHA256).Hash -eq $runtimeHash)) {
  Copy-Item -LiteralPath $cachedNode -Destination $runtimePath
} else {
  Write-Output 'Downloading portable Node.js v24.21.0 runtime...'
  Invoke-WebRequest -Uri 'https://nodejs.org/dist/v24.21.0/win-x64/node.exe' -OutFile $runtimePath
  if ((Get-FileHash -LiteralPath $runtimePath -Algorithm SHA256).Hash -ne $runtimeHash) {
    throw 'Portable Node.js checksum mismatch.'
  }
}

if (Test-Path $archivePath) { Remove-Item -LiteralPath $archivePath -Force }
Compress-Archive -Path (Join-Path $packageDir '*') -DestinationPath $archivePath -Force
$zipHash = (Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash
Write-Output "Runnable folder: $packageDir"
Write-Output "Portable zip:    $archivePath"
Write-Output "ZIP SHA256:      $zipHash"
