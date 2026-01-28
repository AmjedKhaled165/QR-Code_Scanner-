# Bulk Add data-i18n attributes to navbar links in ALL HTML pages
# This script adds data-i18n attributes to common navbar elements

$pagesDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1\pages"
$rootDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1"

# Define replacements for navbar links
$replacements = @(
    @{Pattern = '<a class="nav-link" href="../index.html">Scanner</a>'; Replace = '<a class="nav-link" href="../index.html" data-i18n="nav.scanner">Scanner</a>' },
    @{Pattern = '<a class="nav-link" href="index.html">Scanner</a>'; Replace = '<a class="nav-link" href="index.html" data-i18n="nav.scanner">Scanner</a>' },
    @{Pattern = '<a class="nav-link" href="qr-code-generator.html">Generator</a>'; Replace = '<a class="nav-link" href="qr-code-generator.html" data-i18n="nav.generator">Generator</a>' },
    @{Pattern = '<a class="nav-link" href="about.html">About</a>'; Replace = '<a class="nav-link" href="about.html" data-i18n="nav.about">About</a>' },
    @{Pattern = '<a class="nav-link active" href="about.html">About</a>'; Replace = '<a class="nav-link active" href="about.html" data-i18n="nav.about">About</a>' },
    @{Pattern = '<a class="nav-link" href="contact.html">Contact</a>'; Replace = '<a class="nav-link" href="contact.html" data-i18n="nav.contact">Contact</a>' },
    @{Pattern = '<a class="nav-link active" href="contact.html">Contact</a>'; Replace = '<a class="nav-link active" href="contact.html" data-i18n="nav.contact">Contact</a>' },
    @{Pattern = '>Privacy</a>'; Replace = ' data-i18n="footer.privacy">Privacy</a>' },
    @{Pattern = '>Terms</a>'; Replace = ' data-i18n="footer.terms">Terms</a>' }
)

# Process all HTML files in pages directory
Get-ChildItem -Path $pagesDir -Filter "*.html" | ForEach-Object {
    $file = $_.FullName
    $content = Get-Content -Path $file -Raw -Encoding UTF8
    $modified = $false
    
    foreach ($r in $replacements) {
        if ($content -match [regex]::Escape($r.Pattern) -and $content -notmatch 'data-i18n="nav\.') {
            $content = $content -replace [regex]::Escape($r.Pattern), $r.Replace
            $modified = $true
        }
    }
    
    if ($modified) {
        Set-Content -Path $file -Value $content -Encoding UTF8
        Write-Host "Updated: $($_.Name)" -ForegroundColor Green
    }
    else {
        Write-Host "No changes needed: $($_.Name)" -ForegroundColor Cyan
    }
}

Write-Host "`nDone! data-i18n attributes added to navbar links." -ForegroundColor Green
