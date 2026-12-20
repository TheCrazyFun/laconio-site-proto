param(
  [int]$Port = 8781,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$distDir = Join-Path $PSScriptRoot 'dist'

if (-not (Test-Path (Join-Path $distDir 'index.html'))) {
  Write-Host "ERROR: dist\index.html not found at $distDir" -ForegroundColor Red
  exit 1
}

$mimeTypes = @{
  '.html'  = 'text/html; charset=utf-8'
  '.js'    = 'application/javascript; charset=utf-8'
  '.mjs'   = 'application/javascript; charset=utf-8'
  '.css'   = 'text/css; charset=utf-8'
  '.svg'   = 'image/svg+xml'
  '.png'   = 'image/png'
  '.jpg'   = 'image/jpeg'
  '.jpeg'  = 'image/jpeg'
  '.webp'  = 'image/webp'
  '.gif'   = 'image/gif'
  '.ico'   = 'image/x-icon'
  '.json'  = 'application/json; charset=utf-8'
  '.woff2' = 'font/woff2'
  '.woff'  = 'font/woff'
  '.ttf'   = 'font/ttf'
  '.txt'   = 'text/plain; charset=utf-8'
}

$lanIps = @()
try {
  $lanIps = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' -and $_.PrefixOrigin -ne 'WellKnown' } |
    Select-Object -ExpandProperty IPAddress -Unique
} catch {}

$listener = New-Object System.Net.HttpListener
$lanEnabled = $false

try {
  $listener.Prefixes.Add("http://+:$Port/")
  $listener.Start()
  $lanEnabled = $true
} catch {
  $listener = New-Object System.Net.HttpListener
  $listener.Prefixes.Add("http://127.0.0.1:$Port/")
  $listener.Start()
}

Write-Host ''
Write-Host '  ================================================' -ForegroundColor DarkYellow
Write-Host '   LACONIO Website Prototype — Local HTTP Server' -ForegroundColor Yellow
Write-Host '  ================================================' -ForegroundColor DarkYellow
Write-Host "   Local:   http://127.0.0.1:$Port/" -ForegroundColor Green
if ($lanEnabled -and $lanIps.Count -gt 0) {
  foreach ($ip in $lanIps) {
    Write-Host "   Mobile:  http://${ip}:$Port/" -ForegroundColor Cyan
  }
} else {
  Write-Host "   Tip: Run as Administrator (or use OPEN-SITE.bat) for Wi-Fi LAN access." -ForegroundColor Gray
}
Write-Host '   Press Ctrl+C to stop.' -ForegroundColor Gray
Write-Host ''

if (-not $NoBrowser) {
  Start-Process "http://127.0.0.1:$Port/"
}

$fullDistRoot = [System.IO.Path]::GetFullPath($distDir)

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    try {
      $rawPath = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)
      $relPath = if ($rawPath -eq '/' -or [string]::IsNullOrWhiteSpace($rawPath)) { 'index.html' } else { $rawPath.TrimStart('/') }
      $targetPath = [System.IO.Path]::GetFullPath((Join-Path $fullDistRoot ($relPath -replace '/', '\')))

      if (-not $targetPath.StartsWith($fullDistRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        $res.StatusCode = 403
        $res.Close()
        continue
      }

      if ((Test-Path $targetPath -PathType Container)) {
        $targetPath = Join-Path $targetPath 'index.html'
      }

      if (-not (Test-Path $targetPath -PathType Leaf)) {
        if ([string]::IsNullOrEmpty([System.IO.Path]::GetExtension($relPath))) {
          $targetPath = Join-Path $fullDistRoot 'index.html'
        } else {
          $res.StatusCode = 404
          $bytes404 = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
          $res.OutputStream.Write($bytes404, 0, $bytes404.Length)
          $res.Close()
          continue
        }
      }

      $ext = [System.IO.Path]::GetExtension($targetPath).ToLowerInvariant()
      $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
      $res.Headers.Add('Cache-Control', $(if ($ext -in @('.html', '.js', '.css')) { 'no-cache' } else { 'public, max-age=3600' }))

      $bytes = [System.IO.File]::ReadAllBytes($targetPath)
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
    } catch {
      try { $res.StatusCode = 500; $res.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
