# WORLDTOUCH: local-only server, no extra packages.
$ErrorActionPreference = 'Stop'
$index = Join-Path $PSScriptRoot 'index.html'
if (-not (Test-Path -LiteralPath $index -PathType Leaf)) { throw 'index.html nao encontrado.' }
$port = 8765
$crlf = [string][char]13 + [string][char]10
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
try { $listener.Start() } catch {
  Write-Host 'Porta 8765 ocupada. Feche o outro servidor do jogo e tente novamente.' -ForegroundColor Yellow
  exit 1
}
$url = "http://127.0.0.1:$port/"
function Send-Response($stream, [int]$status, [string]$reason, [byte[]]$body, [bool]$head, [string]$mime) {
  $headers = @("HTTP/1.1 $status $reason", "Content-Type: $mime", "Content-Length: $($body.Length)", "Connection: close", "Cache-Control: no-store", "X-Content-Type-Options: nosniff", "", "") -join $crlf
  $raw = [System.Text.Encoding]::ASCII.GetBytes($headers)
  $stream.Write($raw, 0, $raw.Length)
  if (-not $head -and $body.Length -gt 0) { $stream.Write($body, 0, $body.Length) }
}
Write-Host "WORLDTOUCH: $url" -ForegroundColor Cyan
Write-Host 'Somente neste computador. Mantenha esta janela aberta. Ctrl+C para encerrar.'
try {
  Start-Process $url
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $client.ReceiveTimeout = 3000
      $client.SendTimeout = 10000
      $stream = $client.GetStream()
      $stream.ReadTimeout = 3000
      $buf = New-Object byte[] 16384
      $used = 0
      $end = $false
      while ($used -lt $buf.Length) {
        $n = $stream.Read($buf, $used, $buf.Length - $used)
        if ($n -le 0) { break }
        $used += $n
        $request = [System.Text.Encoding]::ASCII.GetString($buf, 0, $used)
        if ($request.Contains($crlf + $crlf)) { $end = $true; break }
      }
      if (-not $end) { continue }
      $lines = $request -split $crlf
      $parts = $lines[0] -split ' '
      $hosts = @($lines | Where-Object { $_ -match '^Host:' })
      if ($parts.Length -ne 3 -or $hosts.Count -ne 1 -or $hosts[0].Trim() -ine "Host: 127.0.0.1:$port") {
        Send-Response $stream 400 'Bad Request' ([byte[]]@()) $false 'text/plain'; continue
      }
      $method = $parts[0]
      if ($method -cne 'GET' -and $method -cne 'HEAD') {
        Send-Response $stream 405 'Method Not Allowed' ([byte[]]@()) $false 'text/plain'; continue
      }
      $head = $method -ceq 'HEAD'
      $path = ($parts[1] -split '\?',2)[0]
      if ($path -ceq '/' -or $path -ceq '/index.html') {
        Send-Response $stream 200 'OK' ([System.IO.File]::ReadAllBytes($index)) $head 'text/html; charset=utf-8'
      } else {
        Send-Response $stream 404 'Not Found' ([byte[]]@()) $head 'text/plain'
      }
    } catch {
      # A closed or timed-out connection is not fatal.
    } finally { $client.Close() }
  }
} finally { $listener.Stop() }
