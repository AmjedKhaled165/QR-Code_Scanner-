# Comprehensive i18n Update Script
# Adds data-i18n to ALL common text elements across ALL HTML files

$rootDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1"
$pagesDir = "$rootDir\pages"

# Function to add data-i18n to common patterns
function Update-HtmlFile {
    param([string]$FilePath)
    
    $content = Get-Content -Path $FilePath -Raw -Encoding UTF8
    $modified = $false
    $fileName = [System.IO.Path]::GetFileNameWithoutExtension($FilePath)
    
    # Common replacements - all pages
    $replacements = @(
        # Navbar
        @{Pattern = '>Scanner</a>'; Replace = ' data-i18n="nav.scanner">Scanner</a>' },
        @{Pattern = '>Generator</a>'; Replace = ' data-i18n="nav.generator">Generator</a>' },
        @{Pattern = '>About</a>'; Replace = ' data-i18n="nav.about">About</a>' },
        @{Pattern = '>Contact</a>'; Replace = ' data-i18n="nav.contact">Contact</a>' },
        
        # Buttons
        @{Pattern = '>Copy</button>'; Replace = ' data-i18n="scan.copyResults">Copy</button>' },
        @{Pattern = '>Create QR</button>'; Replace = ' data-i18n="scan.createQR">Create QR</button>' },
        @{Pattern = '>Start Camera</button>'; Replace = ' data-i18n="webcam.openCamera">Start Camera</button>' },
        @{Pattern = '>Open Camera</button>'; Replace = ' data-i18n="webcam.openCamera">Open Camera</button>' },
        
        # Common headings
        @{Pattern = '>Scan from Image</h1>'; Replace = ' data-i18n="scan.title">Scan from Image</h1>' },
        @{Pattern = '>Scan from Image</h2>'; Replace = ' data-i18n="scan.title">Scan from Image</h2>' },
        @{Pattern = '>About Us</h1>'; Replace = ' data-i18n="about.title">About Us</h1>' },
        @{Pattern = '>Get in Touch</h1>'; Replace = ' data-i18n="contact.title">Get in Touch</h1>' },
        @{Pattern = '>Privacy Policy</h1>'; Replace = ' data-i18n="privacy.title">Privacy Policy</h1>' },
        @{Pattern = '>Terms of Service</h1>'; Replace = ' data-i18n="terms.title">Terms of Service</h1>' },
        @{Pattern = '>QR Code Generator</h1>'; Replace = ' data-i18n="generator.title">QR Code Generator</h1>' },
        @{Pattern = '>How It Works</h2>'; Replace = ' data-i18n="how.title">How It Works</h2>' },
        @{Pattern = '>Why use an image scanner?</h2>'; Replace = ' data-i18n="why.title">Why use an image scanner?</h2>' },
        
        # Footer
        @{Pattern = '>Privacy</a>'; Replace = ' data-i18n="footer.privacy">Privacy</a>' },
        @{Pattern = '>Terms</a>'; Replace = ' data-i18n="footer.terms">Terms</a>' },
        
        # Labels
        @{Pattern = '>Scanned Content</'; Replace = ' data-i18n="scan.scannedContent">Scanned Content</' },
        @{Pattern = '>Your QR Code</h5>'; Replace = ' data-i18n="generator.yourQR">Your QR Code</h5>' }
    )
    
    foreach ($r in $replacements) {
        # Only apply if not already has data-i18n
        if ($content -match [regex]::Escape($r.Pattern) -and $content -notmatch "data-i18n.*$([regex]::Escape($r.Pattern))") {
            $content = $content -replace [regex]::Escape($r.Pattern), $r.Replace
            $modified = $true
        }
    }
    
    if ($modified) {
        Set-Content -Path $FilePath -Value $content -Encoding UTF8
        Write-Host "Updated: $([System.IO.Path]::GetFileName($FilePath))" -ForegroundColor Green
    }
    else {
        Write-Host "No changes: $([System.IO.Path]::GetFileName($FilePath))" -ForegroundColor Cyan
    }
}

# Process index.html
$indexFile = "$rootDir\index.html"
if (Test-Path $indexFile) {
    Update-HtmlFile -FilePath $indexFile
}

# Process all HTML files in pages directory
Get-ChildItem -Path $pagesDir -Filter "*.html" | ForEach-Object {
    Update-HtmlFile -FilePath $_.FullName
}

Write-Host "`nDone! All files updated with data-i18n attributes." -ForegroundColor Yellow
