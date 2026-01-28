# Bulk Add i18n.js to ALL HTML pages
# This script adds the i18n.js script tag to all HTML files that don't already have it

$pagesDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1\pages"
$rootDir = "C:\Users\Eng.Amjed\Downloads\The Finel QR Clone 1"

# Process all HTML files in pages directory
Get-ChildItem -Path $pagesDir -Filter "*.html" | ForEach-Object {
    $file = $_.FullName
    $content = Get-Content -Path $file -Raw -Encoding UTF8
    
    # Check if i18n.js is already included
    if ($content -notmatch 'i18n\.js') {
        Write-Host "Adding i18n.js to: $($_.Name)"
        
        # Find the closing </body> tag and add i18n.js before it
        # First, try to add after bootstrap script
        if ($content -match '(<script src="\.\.\/assets\/js\/npm_bootstrap@5\.\d+\.\d+_dist_js_bootstrap\.bundle\.min\.js"><\/script>)') {
            $bootstrapTag = $matches[1]
            $newContent = $content -replace [regex]::Escape($bootstrapTag), "$bootstrapTag`r`n  <script src=`"../assets/js/i18n.js`"></script>"
            Set-Content -Path $file -Value $newContent -Encoding UTF8
            Write-Host "  Added after bootstrap script" -ForegroundColor Green
        }
        # If no bootstrap script found, add before </body>
        elseif ($content -match '</body>') {
            $newContent = $content -replace '</body>', "  <script src=`"../assets/js/i18n.js`"></script>`r`n</body>"
            Set-Content -Path $file -Value $newContent -Encoding UTF8
            Write-Host "  Added before </body>" -ForegroundColor Yellow
        }
        else {
            Write-Host "  Could not find insertion point" -ForegroundColor Red
        }
    }
    else {
        Write-Host "Skipping (already has i18n.js): $($_.Name)" -ForegroundColor Cyan
    }
}

# Also process index.html in root
$indexFile = Join-Path $rootDir "index.html"
if (Test-Path $indexFile) {
    $content = Get-Content -Path $indexFile -Raw -Encoding UTF8
    if ($content -notmatch 'i18n\.js') {
        Write-Host "Adding i18n.js to: index.html"
        $newContent = $content -replace '</body>', "  <script src=`"assets/js/i18n.js`"></script>`r`n</body>"
        Set-Content -Path $indexFile -Value $newContent -Encoding UTF8
    }
    else {
        Write-Host "Skipping (already has i18n.js): index.html" -ForegroundColor Cyan
    }
}

Write-Host "`nDone! i18n.js added to all HTML pages." -ForegroundColor Green
