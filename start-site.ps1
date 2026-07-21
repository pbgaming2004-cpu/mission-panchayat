# Local preview server for Mission: Panchayat. No installation required.
param([int]$Port = 8080)

$siteRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")

$mimeTypes = @{
    '.css'  = 'text/css; charset=utf-8'
    '.html' = 'text/html; charset=utf-8'
    '.ico'  = 'image/x-icon'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.js'   = 'text/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.pdf'  = 'application/pdf'
    '.png'  = 'image/png'
    '.svg'  = 'image/svg+xml'
}

try {
    $listener.Start()
    $url = "http://localhost:$Port/"
    Write-Host "Mission: Panchayat is available at $url" -ForegroundColor Green
    Write-Host 'Keep this window open. Press Ctrl+C to stop the server.' -ForegroundColor Yellow
    Start-Process $url

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
        if ([string]::IsNullOrWhiteSpace($relativePath)) { $relativePath = 'index.html' }

        $requestedFile = [IO.Path]::GetFullPath((Join-Path $siteRoot $relativePath))
        $rootPath = [IO.Path]::GetFullPath($siteRoot)
        if (-not $requestedFile.StartsWith($rootPath, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $requestedFile -PathType Leaf)) {
            $context.Response.StatusCode = 404
            $response = [Text.Encoding]::UTF8.GetBytes('404 — File not found')
        } else {
            $extension = [IO.Path]::GetExtension($requestedFile).ToLowerInvariant()
            $context.Response.ContentType = if ($mimeTypes.ContainsKey($extension)) { $mimeTypes[$extension] } else { 'application/octet-stream' }
            $response = [IO.File]::ReadAllBytes($requestedFile)
        }

        $context.Response.ContentLength64 = $response.Length
        $context.Response.OutputStream.Write($response, 0, $response.Length)
        $context.Response.Close()
    }
} finally {
    if ($listener.IsListening) { $listener.Stop() }
    $listener.Close()
}
