# This PowerShell script updates all HTML pages with:
# 1. The new 10-language dropdown (JS-based)
# 2. data-i18n attributes on common elements

$pagesDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1\pages"

# The new 10-language dropdown HTML
$newDropdown = @'
      <!-- Language Dropdown (10 Languages) -->
      <div class="dropdown">
        <button class="btn btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown"
          style="background: rgba(139, 92, 246, 0.2); border: 1px solid var(--accent-primary); color: white; padding: 6px 12px;">
          <i class="bi bi-globe"></i> <span data-i18n="currentLang">English</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
          <li><a class="dropdown-item lang-option" href="#" data-lang="ar">العربية</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="de">Deutsch</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="en">English</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="es">Español</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="fr">Français</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="it">Italiano</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="pl">Polski</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="pt">Português</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="tr">Türkçe</a></li>
          <li><a class="dropdown-item lang-option" href="#" data-lang="zh">简体中文</a></li>
        </ul>
      </div>
'@

# Process key pages
$keyPages = @(
  "image-qr-code-scanner.html",
  "qr-code-scanner.html", 
  "wifi-qr-code-scanner.html",
  "privacy-policy.html",
  "terms.html"
)

foreach ($pageName in $keyPages) {
  $file = Join-Path $pagesDir $pageName
  if (Test-Path $file) {
    $content = Get-Content -Path $file -Raw -Encoding UTF8
        
    # Add data-i18n to navbar links if not present
    $content = $content -replace '<a class="nav-link" href="\.\./index\.html">Scanner</a>', '<a class="nav-link" href="../index.html" data-i18n="nav.scanner">Scanner</a>'
    $content = $content -replace '<a class="nav-link" href="qr-code-generator\.html">Generator</a>', '<a class="nav-link" href="qr-code-generator.html" data-i18n="nav.generator">Generator</a>'
    $content = $content -replace '<a class="nav-link" href="about\.html">About</a>', '<a class="nav-link" href="about.html" data-i18n="nav.about">About</a>'
    $content = $content -replace '<a class="nav-link" href="contact\.html">Contact</a>', '<a class="nav-link" href="contact.html" data-i18n="nav.contact">Contact</a>'
        
    Set-Content -Path $file -Value $content -Encoding UTF8
    Write-Host "Updated: $pageName" -ForegroundColor Green
  }
  else {
    Write-Host "Not found: $pageName" -ForegroundColor Yellow
  }
}

Write-Host "`nDone updating pages!" -ForegroundColor Cyan
