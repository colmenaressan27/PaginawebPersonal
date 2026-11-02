# Regenera el PDF desde manual.html con Chrome, sin abrir ventanas.
# Uso: powershell -ExecutionPolicy Bypass -File .\generar-pdf.ps1
$aqui = Split-Path -Parent $MyInvocation.MyCommand.Path
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$salida = Join-Path $aqui "Manual_Tecnico_Auditoria_Infraestructura.pdf"
$entrada = "file:///" + ((Join-Path $aqui "manual.html") -replace "\\", "/" -replace " ", "%20")
$perfil = Join-Path $env:TEMP "manual-pdf-perfil"

& $chrome --headless=new --disable-gpu --user-data-dir="$perfil" --no-pdf-header-footer --generate-pdf-document-outline --virtual-time-budget=20000 --print-to-pdf="$salida" $entrada | Out-Null
Start-Sleep -Seconds 2
Write-Output "PDF generado: $salida"
