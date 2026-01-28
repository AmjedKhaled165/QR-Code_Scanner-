$files = @(
    "qr-code-generator_es-ES.html",
    "qr-code-generator_fr-FR.html",
    "qr-code-generator_it-IT.html",
    "qr-code-generator_pl-PL.html",
    "qr-code-generator_pt-PT.html",
    "qr-code-generator_tr-TR.html",
    "qr-code-generator_zh-CN.html"
)

$basePath = "c:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1\pages"

foreach ($file in $files) {
    $filePath = Join-Path $basePath $file
    if (Test-Path $filePath) {
        Write-Host "Processing: $file"
        
        # Read content
        $content = Get-Content $filePath -Raw -Encoding UTF8
        
        # Fix About and Contact links - generic approach
        $content = $content -replace 'href="about\.html">', 'href="../index.html">'
        $content = $content -replace 'href="contact\.html">', 'href="../index.html">'
        
        # Fix English link
        $content = $content -replace 'href="qr-code-generator_en\.html">English', 'href="qr-code-generator.html">English'
        
        # Fix icon
        $content = $content -replace '<i class="fa fa-flag"></i>', '<i class="bi bi-globe"></i>'
        
        # Write back
        Set-Content $filePath -Value $content -Encoding UTF8 -NoNewline
        
        Write-Host "Updated: $file"
    } else {
        Write-Host "Not found: $file"
    }
}

Write-Host ""
Write-Host "All files processed!"
